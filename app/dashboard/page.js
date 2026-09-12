'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Vapi from '@vapi-ai/web';

const sb = createClient(
  'https://yzhzlnqblrtrnjnymbcs.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl6aHpsbnFibHJ0cm5qbnltYmNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1Mjk4NzYsImV4cCI6MjA5NzEwNTg3Nn0.j8N1YsrDHQ4ZFHUkptqgPWwCtp2wux4cyZZudNOtuuY'
);

const VAPI_KEY = '856a7bae-af7f-49b0-9b60-b7b2b18cea21';

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Inter',sans-serif;background:#0e0e0f;color:#e8e8ea}
.app{display:flex;height:100vh;overflow:hidden}
.sb{width:200px;flex-shrink:0;background:#141416;border-right:0.5px solid #2a2a2e;display:flex;flex-direction:column}
.logo{padding:16px 14px 14px;border-bottom:0.5px solid #2a2a2e;display:flex;align-items:center;gap:9px}
.logo-icon{width:28px;height:28px;border-radius:7px;background:#1a6ef5;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.logo-icon svg{width:14px;height:14px;fill:white}
.logo-name{font-size:13px;font-weight:500;color:#e8e8ea}
.logo-tag{font-size:10px;color:#555558;margin-top:1px}
.nav{flex:1;padding:10px 8px;overflow-y:auto}
.nl{font-size:10px;font-weight:500;color:#3a3a3e;text-transform:uppercase;letter-spacing:.07em;padding:8px 8px 4px}
.ni{display:flex;align-items:center;gap:7px;padding:7px 8px;border-radius:7px;font-size:12.5px;color:#666669;cursor:pointer;margin-bottom:1px;transition:all .1s;position:relative}
.ni:hover{background:#1e1e22;color:#b8b8bc}
.ni.active{background:#0d1a2d;color:#4d8ff5;font-weight:500}
.ni svg{width:15px;height:15px;flex-shrink:0}
.nbadge{margin-left:auto;font-size:10px;font-weight:500;background:#c0392b;color:#fff;padding:1px 6px;border-radius:10px}
.sfooter{padding:10px 8px;border-top:0.5px solid #2a2a2e}
.urow{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:7px;cursor:pointer;transition:background .1s}
.urow:hover{background:#1e1e22}
.av{width:26px;height:26px;border-radius:50%;background:#0d1a2d;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:500;color:#4d8ff5}
.uname{font-size:12px;font-weight:500;color:#c8c8cc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.uplan{font-size:10px;color:#555558}
.main{flex:1;display:flex;flex-direction:column;overflow:hidden}
.topbar{display:flex;align-items:center;justify-content:space-between;padding:12px 22px;background:#141416;border-bottom:0.5px solid #2a2a2e}
.topbar h1{font-size:14px;font-weight:500;color:#e8e8ea}
.topbar p{font-size:11px;color:#555558;margin-top:1px}
.tactions{display:flex;gap:7px}
.btn{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:7px;font-size:11.5px;font-weight:500;cursor:pointer;border:0.5px solid #2e2e34;background:#1e1e22;color:#888889;font-family:'Inter',sans-serif;transition:all .1s}
.btn:hover{background:#252528;color:#c8c8cc}
.btn svg{width:13px;height:13px}
.btn-p{background:#1a6ef5;color:#fff;border-color:transparent}
.btn-p:hover{background:#1560d8}
.btn-stop{padding:5px 10px;border-radius:7px;font-size:11px;font-weight:500;background:#2d1010;color:#e05555;border:0.5px solid #3d1515;cursor:pointer;font-family:'Inter',sans-serif}
.content{flex:1;overflow-y:auto;padding:16px 22px}
.live{display:flex;align-items:center;gap:10px;padding:11px 14px;background:#0d1e0d;border:0.5px solid #1e3e1e;border-radius:10px;margin-bottom:14px}
.lpulse{width:7px;height:7px;border-radius:50%;background:#22c55e;flex-shrink:0;animation:pulse 1.4s infinite}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.8)}}
.llabel{font-size:11px;font-weight:500;color:#22c55e}
.ltxt{font-size:11px;color:#22c55e;opacity:.6;margin-top:1px;max-width:380px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.test-box{display:flex;align-items:center;gap:12px;padding:12px 14px;background:#141416;border:0.5px solid #2a2a2e;border-radius:10px;margin-bottom:14px}
.test-info{flex:1}
.test-label{font-size:12.5px;font-weight:500;color:#c8c8cc}
.test-sub{font-size:11px;color:#555558;margin-top:2px}
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-bottom:14px}
.mc{background:#141416;border:0.5px solid #2a2a2e;border-radius:10px;padding:13px 14px}
.ml{font-size:11px;color:#555558;margin-bottom:5px}
.mv{font-size:22px;font-weight:500;color:#e8e8ea;line-height:1}
.md{font-size:10px;margin-top:4px;color:#22c55e}
.md.flat{color:#555558}
.g2{display:grid;grid-template-columns:1fr 240px;gap:10px}
.card{background:#141416;border:0.5px solid #2a2a2e;border-radius:10px;overflow:hidden}
.ch{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:0.5px solid #2a2a2e}
.ct{font-size:12px;font-weight:500;color:#c8c8cc}
.cr{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:0.5px solid #1e1e22;cursor:pointer;transition:background .1s}
.cr:last-child{border-bottom:none}
.cr:hover{background:#1a1a1e}
.cav{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;flex-shrink:0}
.cname{font-size:12.5px;font-weight:500;color:#c8c8cc}
.cprev{font-size:11px;color:#555558;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:210px}
.ctime{font-size:10px;color:#555558;margin-bottom:3px;text-align:right}
.badge{font-size:10px;font-weight:500;padding:2px 7px;border-radius:9px}
.bl{background:#0a2918;color:#22c55e}
.bd{background:#0d1a2d;color:#4d8ff5}
.bm{background:#2d1010;color:#e05555}
.br{background:#1e1a0d;color:#d4943a}
.ar{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:0.5px solid #1e1e22}
.ar:last-child{border-bottom:none}
.adot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.don{background:#22c55e}
.dbusy{background:#d4943a}
.aname{font-size:12px;font-weight:500;color:#c8c8cc;flex:1}
.asub{font-size:10px;color:#555558;margin-top:1px}
.astat{font-size:11px;color:#666669}
.agents-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.agent-card{background:#141416;border:0.5px solid #2a2a2e;border-radius:10px;padding:16px}
.agent-name{font-size:13px;font-weight:500;color:#c8c8cc;margin-bottom:4px}
.agent-desc{font-size:11px;color:#555558;margin-bottom:14px;line-height:1.5}
.agent-stats{display:flex;gap:20px;margin-bottom:14px}
.sv{font-size:20px;font-weight:500}
.sl{font-size:10px;color:#555558;margin-top:2px}
.filter-bar{display:flex;gap:6px;margin-bottom:12px}
.fbtn{padding:5px 12px;border-radius:20px;font-size:11px;font-weight:500;border:0.5px solid #2e2e34;background:#1e1e22;color:#666669;cursor:pointer;font-family:'Inter',sans-serif;transition:all .1s}
.fbtn:hover{background:#252528;color:#c8c8cc}
.fbtn.active{background:#1a6ef5;color:#fff;border-color:transparent}
.srow{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:0.5px solid #2a2a2e}
.srow:last-child{border-bottom:none}
.slabel{font-size:12.5px;font-weight:500;color:#c8c8cc}
.sdesc{font-size:11px;color:#555558;margin-top:2px}
.sinput{padding:5px 10px;border:0.5px solid #2e2e34;border-radius:7px;font-size:12px;font-family:'Inter',sans-serif;color:#c8c8cc;background:#1e1e22;outline:none;width:190px}
.sinput:focus{border-color:#1a6ef5}
.plan-card{border:0.5px solid #2a2a2e;border-radius:9px;padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between}
.empty{padding:28px;text-align:center;color:#555558;font-size:12px}
`;

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [agents, setAgents] = useState([]);
  const [calls, setCalls] = useState([]);
  const [callActive, setCallActive] = useState(false);
  const [transcript, setTranscript] = useState('En attente...');
  const [vapi, setVapi] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [callFilter, setCallFilter] = useState('all');

  useEffect(() => {
    sb.auth.getSession().then(({ data: { session } }) => {
      if (!session) { window.location.href = '/login'; return; }
      setUser(session.user);
      loadData(session.user);
    });
    const v = new Vapi(VAPI_KEY);
    v.on('call-start', () => setCallActive(true));
    v.on('call-end', () => { setCallActive(false); setTranscript('En attente...'); });
    v.on('message', (msg) => {
      if (msg.type === 'transcript') {
        setTranscript(`${msg.role === 'assistant' ? 'Agent' : 'Client'} : ${msg.transcript}`);
      }
    });
    v.on('error', () => setCallActive(false));
    setVapi(v);
    return () => { try { v.stop(); } catch(e) {} };
  }, []);

  async function loadData(u) {
    const { data: ag } = await sb.from('agents').select('*').eq('user_id', u.id);
    if (ag && ag.length > 0) {
      setAgents(ag);
    } else {
      const defaults = [
        { user_id: u.id, name: 'Agent Accueil', description: 'Répond aux appels entrants', status: 'online', satisfaction: 91, resolution: '94%', transfert: true, is_rdv: false },
        { user_id: u.id, name: 'Agent RDV', description: 'Gère les rendez-vous automatiquement', status: 'busy', satisfaction: 88, resolution: '87%', transfert: false, is_rdv: true },
        { user_id: u.id, name: 'Agent FAQ', description: 'Répond aux questions fréquentes', status: 'online', satisfaction: 76, resolution: '79%', transfert: true, is_rdv: false },
      ];
      await sb.from('agents').insert(defaults);
      const { data: fresh } = await sb.from('agents').select('*').eq('user_id', u.id);
      setAgents(fresh || defaults);
    }
    const { data: cl } = await sb.from('calls').select('*').order('created_at', { ascending: false }).limit(50);
    setCalls(cl || []);
  }

  async function startCall() {
    if (!vapi || callActive) return;
    try {
      const agentId = agents[0]?.vapi_assistant_id || 'c17ac66a-d6c1-484a-89a9-b39d46697531';
      await vapi.start(agentId);
    } catch(e) { console.error('Vapi error'); }
  }

  function stopCall() {
    if (vapi) { try { vapi.stop(); } catch(e) {} }
    setCallActive(false);
  }

  async function logout() {
    await sb.auth.signOut();
    window.location.href = '/login';
  }

  async function startCheckout(plan) {
    try {
      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan })
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch(e) { console.error('Checkout error'); }
  }

  const phoneIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>;
  const dashIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>;
  const robotIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>;
  const settingsIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>;
  const plusIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>;
  const dlIcon = <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>;

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: dashIcon },
    { id: 'appels', label: 'Appels', icon: phoneIcon },
    { id: 'agents', label: 'Agents IA', icon: robotIcon },
    { id: 'parametres', label: 'Paramètres', icon: settingsIcon },
  ];

  const missedCount = calls.filter(c => c.status === 'missed').length;
  const badgeClass = { live: 'badge bl', done: 'badge bd', missed: 'badge bm', rdv: 'badge br' };
  const badgeLabel = { live: 'En cours', done: 'Résolu', missed: 'Manqué', rdv: 'RDV planifié' };

  const plans = [
    { id: 'starter', name: 'Starter', price: '299€/mois', features: '500 min · 1 agent · Support email', color: '#1a6ef5' },
    { id: 'pro', name: 'Pro', price: '499€/mois', features: '1500 min · 3 agents · Support prioritaire', color: '#22c55e' },
    { id: 'enterprise', name: 'Business', price: '899€/mois', features: '3000 min · Agents illimités · Support dédié', color: '#d4943a' },
  ];

  const avatarColors = [
    { bg: '#0d1a2d', color: '#4d8ff5' },
    { bg: '#0d2918', color: '#22c55e' },
    { bg: '#1e1a0d', color: '#d4943a' },
    { bg: '#2d1010', color: '#e05555' },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="app">
        <aside className="sb">
          <div className="logo">
            <div className="logo-icon">{phoneIcon}</div>
            <div>
              <div className="logo-name">VoiceAI</div>
              <div className="logo-tag">Assistant vocal IA</div>
            </div>
          </div>
          <nav className="nav">
            <div className="nl">Principal</div>
            {nav.map(n => (
              <div key={n.id} className={`ni${page === n.id ? ' active' : ''}`} onClick={() => setPage(n.id)}>
                {n.icon}
                {n.label}
                {n.id === 'appels' && missedCount > 0 && <span className="nbadge">{missedCount}</span>}
              </div>
            ))}
          </nav>
          <div className="sfooter">
            <div className="urow" onClick={logout}>
              <div className="av">{user?.email?.[0]?.toUpperCase() || 'U'}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="uname">{user?.email?.split('@')[0]}</div>
                <div className="uplan">Plan Starter</div>
              </div>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <h1>{nav.find(n => n.id === page)?.label}</h1>
              <p>{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="tactions">
              {page === 'dashboard' && <>
                <button className="btn" onClick={() => {}}>{dlIcon} Exporter</button>
                <button className="btn btn-p" onClick={() => setPage('agents')}>{plusIcon} Nouvel agent</button>
              </>}
            </div>
          </div>

          <div className="content">

            {page === 'dashboard' && (
              <div>
                {callActive ? (
                  <div className="live">
                    <div className="lpulse" />
                    <div style={{ flex: 1 }}>
                      <div className="llabel">Appel en cours</div>
                      <div className="ltxt">{transcript}</div>
                    </div>
                    <button className="btn-stop" onClick={stopCall}>Raccrocher</button>
                  </div>
                ) : (
                  <div className="test-box">
                    <div className="test-info">
                      <div className="test-label">Tester votre agent vocal</div>
                      <div className="test-sub">Démarrez un appel de démonstration depuis le navigateur</div>
                    </div>
                    <button className="btn btn-p" onClick={startCall}>{phoneIcon} Démarrer un appel</button>
                  </div>
                )}

                <div className="metrics">
                  {[
                    { label: "Appels aujourd'hui", value: calls.length || 0, delta: '↑ +12% vs hier', flat: false },
                    { label: 'Taux de résolution', value: '84%', delta: '↑ +3pts ce mois', flat: false },
                    { label: 'RDV planifiés', value: calls.filter(c => c.status === 'rdv').length || 0, delta: '↑ ce mois', flat: false },
                    { label: 'Durée moy.', value: '2m14', delta: '— Stable', flat: true },
                  ].map((m, i) => (
                    <div key={i} className="mc">
                      <div className="ml">{m.label}</div>
                      <div className="mv">{m.value}</div>
                      <div className={`md${m.flat ? ' flat' : ''}`}>{m.delta}</div>
                    </div>
                  ))}
                </div>

                <div className="g2">
                  <div className="card">
                    <div className="ch">
                      <span className="ct">Appels récents</span>
                      <button className="btn" style={{ padding: '3px 8px', fontSize: 11 }} onClick={() => setPage('appels')}>Voir tout</button>
                    </div>
                    {calls.length === 0
                      ? <div className="empty">Aucun appel — testez votre agent !</div>
                      : calls.slice(0, 5).map((c, i) => {
                          const col = avatarColors[i % avatarColors.length];
                          return (
                            <div key={i} className="cr">
                              <div className="cav" style={{ background: col.bg, color: col.color }}>{(c.caller_name || 'IN')[0]}</div>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div className="cname">{c.caller_name || 'Inconnu'}</div>
                                <div className="cprev">{c.summary || '—'}</div>
                              </div>
                              <div>
                                <div className="ctime">{c.created_at ? new Date(c.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—'}</div>
                                <span className={badgeClass[c.status] || 'badge bd'}>{badgeLabel[c.status] || 'Résolu'}</span>
                              </div>
                            </div>
                          );
                        })}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="card">
                      <div className="ch"><span className="ct">Agents actifs</span></div>
                      {agents.map((a, i) => (
                        <div key={i} className="ar">
                          <div className={`adot ${a.status === 'online' ? 'don' : 'dbusy'}`} />
                          <div style={{ flex: 1 }}>
                            <div className="aname">{a.name}</div>
                            <div className="asub">{a.resolution || '—'} résolution</div>
                          </div>
                          <div className="astat">{a.calls_count || 0} appels</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {page === 'appels' && (
              <div>
                <div className="filter-bar">
                  {[
                    { id: 'all', label: 'Tous' },
                    { id: 'done', label: 'Résolus' },
                    { id: 'rdv', label: 'RDV' },
                    { id: 'live', label: 'En cours' },
                    { id: 'missed', label: 'Manqués' },
                  ].map(f => (
                    <button key={f.id} className={`fbtn${callFilter === f.id ? ' active' : ''}`} onClick={() => setCallFilter(f.id)}>{f.label}</button>
                  ))}
                </div>
                <div className="card">
                  {calls.length === 0
                    ? <div className="empty">Aucun appel pour l'instant</div>
                    : (callFilter === 'all' ? calls : calls.filter(c => c.status === callFilter)).map((c, i) => {
                        const col = avatarColors[i % avatarColors.length];
                        return (
                          <div key={i} className="cr">
                            <div className="cav" style={{ background: col.bg, color: col.color }}>{(c.caller_name || 'IN')[0]}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div className="cname">{c.caller_name || 'Inconnu'}</div>
                              <div className="cprev">{c.summary || '—'}</div>
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <div className="ctime">{c.created_at ? new Date(c.created_at).toLocaleString('fr-FR') : '—'}</div>
                              <span className={badgeClass[c.status] || 'badge bd'}>{badgeLabel[c.status] || 'Résolu'}</span>
                            </div>
                          </div>
                        );
                      })}
                </div>
              </div>
            )}

            {page === 'agents' && (
              <div>
                <div style={{ marginBottom: 12 }}>
                  <button className="btn btn-p" onClick={() => window.location.href = '/onboarding'}>{plusIcon} Créer un agent</button>
                </div>
                <div className="agents-grid">
                  {agents.map((a, i) => (
                    <div key={i} className="agent-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                        <div className={`adot ${a.status === 'online' ? 'don' : 'dbusy'}`} />
                        <div className="agent-name">{a.name}</div>
                      </div>
                      <div className="agent-desc">{a.description}</div>
                      <div className="agent-stats">
                        <div>
                          <div className="sv" style={{ color: '#4d8ff5' }}>{a.resolution || '—'}</div>
                          <div className="sl">Résolution</div>
                        </div>
                        <div>
                          <div className="sv" style={{ color: '#22c55e' }}>{a.satisfaction || 0}%</div>
                          <div className="sl">Satisfaction</div>
                        </div>
                      </div>
                      <button className="btn" style={{ width: '100%', justifyContent: 'center' }} onClick={startCall}>
                        {phoneIcon} Tester cet agent
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {page === 'parametres' && (
              <div style={{ maxWidth: 500 }}>
                <div className="card" style={{ marginBottom: 12 }}>
                  <div className="ch"><span className="ct">Compte</span></div>
                  <div style={{ padding: '0 14px' }}>
                    <div className="srow">
                      <div><div className="slabel">Email</div><div className="sdesc">{user?.email}</div></div>
                    </div>
                    <div className="srow">
                      <div><div className="slabel">Plan actuel</div><div className="sdesc">Starter — gratuit</div></div>
                    </div>
                    <div className="srow">
                      <div><div className="slabel">Vapi</div><div className="sdesc">Connecté</div></div>
                    </div>
                    <div className="srow">
                      <div><div className="slabel">Supabase</div><div className="sdesc">Connecté</div></div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="ch"><span className="ct">Changer de plan</span></div>
                  <div style={{ padding: '10px 14px' }}>
                    {plans.map(p => (
                      <div key={p.id} className="plan-card">
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500, color: p.color }}>{p.name} — {p.price}</div>
                          <div style={{ fontSize: 11, color: '#555558', marginTop: 3 }}>{p.features}</div>
                        </div>
                        <button className="btn" style={{ borderColor: p.color, color: p.color }} onClick={() => startCheckout(p.id)}>Choisir</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </>
  );
}
