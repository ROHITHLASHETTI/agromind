import React, { useState, useEffect } from 'react';
import { Brain, Zap, TrendingUp, TrendingDown, Users, ShieldCheck, FileCheck, AlertTriangle, RefreshCw, CheckCircle, Radio, Map } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

// ── Circular Progress Ring ─────────────────────────────
function ProgressRing({ pct, size = 72, stroke = 6, color = 'var(--emerald)', bg = '#E2EBE7', label, sublabel }) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ - (pct / 100) * circ;
    return (
        <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
            <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={bg} strokeWidth={stroke} />
                <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
                    strokeDasharray={circ} strokeDashoffset={offset}
                    strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s ease' }} />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 13, fontWeight: 900, color, lineHeight: 1 }}>{label}</span>
                {sublabel && <span style={{ fontSize: 9, color: '#8EA5B5', marginTop: 1, fontWeight: 600 }}>{sublabel}</span>}
            </div>
        </div>
    );
}

// ── Thread Status Badge ────────────────────────────────
const STATUS = {
    active: { color: '#0070FF', bg: 'rgba(0,112,255,0.1)', label: 'Negotiating' },
    winning: { color: 'var(--emerald)', bg: 'rgba(80,200,120,0.12)', label: '🏆 Winning Bid' },
    rejected: { color: '#EF4444', bg: 'rgba(239,68,68,0.08)', label: 'Rejected' },
    paused: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)', label: 'Awaiting' },
};

export function GhostBroker() {
    const [floorPrice, setFloorPrice] = useState(20);
    const [targetPrice, setTargetPrice] = useState(26);
    const [urgency, setUrgency] = useState('balanced'); // patient | balanced | urgent
    const [isAgentActive, setIsAgentActive] = useState(true);
    const [showContract, setShowContract] = useState(false);
    const [tick, setTick] = useState(0);

    // Simulate live ticking for "realtime" effect
    useEffect(() => {
        const id = setInterval(() => { if (isAgentActive) setTick(t => t + 1); }, 3000);
        return () => clearInterval(id);
    }, [isAgentActive]);

    const urgencyAccent = { patient: 'var(--emerald)', balanced: '#0070FF', urgent: '#F59E0B' };
    const accent = urgencyAccent[urgency];

    const threads = [
        {
            id: 1,
            buyer: 'Reliance Retail',
            type: 'Supermarket Chain',
            currentBid: 25,
            bidtrend: +2,
            status: 'winning',
            turns: 3,
            priceGapPct: Math.round(((25 - floorPrice) / (targetPrice - floorPrice)) * 100),
            logs: [
                'Buyer opened at ₹22/kg for 200 kg.',
                'Agent: Countered ₹25 citing Zero-Residue badge & Grade A, 98% ripeness score.',
                `Buyer accepted ₹25. ${25 >= targetPrice ? '✅ TARGET HIT!' : `₹${targetPrice - 25} below target.`}`,
            ],
        },
        {
            id: 2,
            buyer: 'FreshMart Pvt. Ltd.',
            type: 'Retail Chain',
            currentBid: 23,
            bidtrend: +1,
            status: 'active',
            turns: 2,
            priceGapPct: Math.round(((23 - floorPrice) / (targetPrice - floorPrice)) * 100),
            logs: [
                'Buyer opened at ₹21/kg for 150 kg.',
                'Agent: Countered ₹24 with Agmarknet data — Grade A mandi avg ₹27.',
                `Buyer counter-offered ₹23. Agent evaluating…`,
            ],
        },
        {
            id: 3,
            buyer: 'Local Mandi #4',
            type: 'Wholesale Market',
            currentBid: 19,
            bidtrend: -1,
            status: 'rejected',
            turns: 1,
            priceGapPct: Math.max(0, Math.round(((19 - floorPrice) / (targetPrice - floorPrice)) * 100)),
            logs: [
                'Buyer offered ₹19/kg — below floor price.',
                `Agent: Auto-rejected. Floor = ₹${floorPrice}/kg. Buyer notified.`,
            ],
        },
    ];

    const winningThread = threads.find(t => t.status === 'winning');
    const isTargetHit = winningThread && winningThread.currentBid >= targetPrice;

    const poolingFarms = [
        { name: 'Farm A (You)', secured: 1.0, color: 'var(--emerald)' },
        { name: 'Ravi Farms', secured: 1.5, color: '#0070FF' },
        { name: 'GreenValley', secured: 1.0, color: '#7C3AED' },
        { name: 'Patil Agro', secured: 0, color: '#9CA3AF' },
    ];
    const totalSecured = poolingFarms.reduce((s, f) => s + f.secured, 0);
    const poolTarget = 5.0;

    return (
        <div className="animate-slide-up" style={{ paddingBottom: '2rem', position: 'relative' }}>

            {/* ── Purity Leverage Floating Badge ── */}
            <div style={{
                position: 'sticky', top: 10, zIndex: 50, float: 'right',
                background: 'linear-gradient(135deg, rgba(80,200,120,0.95), rgba(46,139,87,0.92))',
                color: 'white', borderRadius: 999, padding: '0.45rem 1.1rem',
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                boxShadow: '0 4px 20px rgba(80,200,120,0.45)', backdropFilter: 'blur(8px)',
                fontSize: '0.78rem', fontWeight: 700, marginBottom: '-2.5rem'
            }}>
                <span style={{ position: 'relative', display: 'inline-flex' }}>
                    <span className="animate-ping" style={{ width: 8, height: 8, borderRadius: '50%', background: 'rgba(255,255,255,0.8)', position: 'absolute', inset: 0 }} />
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'white', display: 'block' }} />
                </span>
                <ShieldCheck size={14} />
                Active Leverage: Green Purity Badge (+35% Value)
            </div>

            {/* ── Page Header ── */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem', paddingRight: 10 }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Montserrat, sans-serif', margin: 0 }}>Ghost Broker</h1>
                    <p style={{ marginTop: '0.3rem', fontSize: '0.9rem' }}>Autonomous Negotiation Command Center — Gemini 1.5 Pro</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Badge type={isAgentActive ? 'emerald' : 'default'}>{isAgentActive ? '● Agent Active' : '○ Paused'}</Badge>
                    <label className="toggle" style={{ cursor: 'pointer' }}>
                        <input type="checkbox" checked={isAgentActive} onChange={e => setIsAgentActive(e.target.checked)} />
                        <span className="toggle-slider" />
                    </label>
                </div>
            </div>

            {/* ── 3-Column Layout ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr 280px', gap: '1.25rem', alignItems: 'start' }}>

                {/* ════════════════════════════════════
            LEFT: Strategy & Guardrails
        ════════════════════════════════════ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Broker Status Card */}
                    <div style={{
                        background: 'linear-gradient(145deg, var(--slate) 0%, #3a5068 100%)',
                        borderRadius: 20, padding: '1.25rem', color: 'white',
                        boxShadow: '0 12px 36px rgba(44,62,80,0.35)', position: 'relative', overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(0,112,255,0.12)' }} />
                        <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(80,200,120,0.08)' }} />
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(0,112,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <Brain size={24} style={{ color: '#5BA8FF' }} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>Gemini 1.5 Pro</div>
                                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)' }}>Negotiation Engine</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(255,255,255,0.07)', borderRadius: 999, padding: '0.3rem 0.75rem', fontSize: '0.75rem', fontWeight: 600 }}>
                                <span className="status-dot" style={{ width: 7, height: 7, background: isAgentActive ? 'var(--emerald)' : '#9CA3AF' }} />
                                {isAgentActive ? 'Live' : 'Paused'}
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 999, padding: '0.3rem 0.75rem', fontSize: '0.72rem', fontWeight: 600 }}>
                                {threads.filter(t => t.status !== 'rejected').length} Active Threads
                            </div>
                            <div style={{ background: 'rgba(0,112,255,0.25)', borderRadius: 999, padding: '0.3rem 0.75rem', fontSize: '0.72rem', fontWeight: 600, color: '#5BA8FF' }}>
                                Turn {tick % 12 + 1}
                            </div>
                        </div>
                    </div>

                    {/* Price Guardrails */}
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.1rem' }}>
                            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(80,200,120,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <TrendingUp size={16} style={{ color: 'var(--emerald)' }} />
                            </div>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>Price Guardrails</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate-muted)' }}>Floor Price (Min)</span>
                                    <span style={{ fontWeight: 800, fontFamily: 'monospace', color: 'var(--slate)', fontSize: '0.9rem' }}>₹{floorPrice}/kg</span>
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <input type="range" min="10" max={targetPrice - 1} value={floorPrice} onChange={e => setFloorPrice(+e.target.value)}
                                        style={{ width: '100%', accentColor: '#6B7280' }} />
                                </div>
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--emerald-dark)' }}>Target Price</span>
                                    <span style={{ fontWeight: 900, fontFamily: 'monospace', color: 'var(--emerald)', fontSize: '1rem' }}>₹{targetPrice}/kg</span>
                                </div>
                                <div style={{ position: 'relative' }}>
                                    {/* Glowing gradient track effect */}
                                    <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: `${((targetPrice - floorPrice - 1) / (40 - floorPrice)) * 100}%`, height: 6, borderRadius: 999, background: `linear-gradient(90deg, rgba(80,200,120,0.3), var(--emerald))`, pointerEvents: 'none', zIndex: 1 }} />
                                    <input type="range" min={floorPrice + 1} max="40" value={targetPrice} onChange={e => setTargetPrice(+e.target.value)}
                                        style={{ width: '100%', accentColor: 'var(--emerald)' }} />
                                </div>
                            </div>
                            {/* Price gap visual */}
                            <div style={{ background: 'rgba(80,200,120,0.06)', borderRadius: 12, padding: '0.6rem 0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', fontWeight: 600 }}>Negotiation Range</span>
                                <span style={{ fontWeight: 800, color: 'var(--emerald)', fontFamily: 'monospace' }}>₹{floorPrice}–₹{targetPrice}</span>
                            </div>
                        </div>
                    </div>

                    {/* Urgency Selector */}
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                            <Zap size={16} style={{ color: accent }} />
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>Urgency Mode</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.35rem' }}>
                            {[
                                { key: 'patient', label: 'Patient', icon: '🕰️', desc: 'Max price' },
                                { key: 'balanced', label: 'Balanced', icon: '⚖️', desc: 'Smart' },
                                { key: 'urgent', label: 'Urgent', icon: '⚡', desc: 'Fast close' },
                            ].map(u => (
                                <button key={u.key} onClick={() => setUrgency(u.key)} style={{
                                    padding: '0.6rem 0.4rem', borderRadius: 12, border: `2px solid ${urgency === u.key ? accent : 'transparent'}`,
                                    background: urgency === u.key ? `${accent}15` : '#F4F8F6',
                                    cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s',
                                }}>
                                    <div style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{u.icon}</div>
                                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: urgency === u.key ? accent : 'var(--slate)', lineHeight: 1.2 }}>{u.label}</div>
                                    <div style={{ fontSize: '0.62rem', color: 'var(--slate-muted)' }}>{u.desc}</div>
                                </button>
                            ))}
                        </div>
                        <div style={{ marginTop: '0.75rem', padding: '0.5rem 0.75rem', background: `${accent}0D`, borderRadius: 10, fontSize: '0.75rem', color: 'var(--slate-muted)', borderLeft: `3px solid ${accent}` }}>
                            {urgency === 'patient' && 'Agent will hold firm at target. May take 2–3 days.'}
                            {urgency === 'balanced' && 'Agent balances speed & price. Accepts 95% of target.'}
                            {urgency === 'urgent' && 'Agent closes at floor+20% within 4 hours. Amber alerts on.'}
                        </div>
                    </div>
                </div>

                {/* ════════════════════════════════════
            CENTER: Live Negotiation Monitor
        ════════════════════════════════════ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Header row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', align: 'center', gap: '0.5rem' }}>
                            <Radio size={16} style={{ color: isAgentActive ? 'var(--emerald)' : 'var(--slate-muted)' }} className={isAgentActive ? 'animate-pulse-green' : ''} />
                            <span style={{ fontWeight: 700, color: 'var(--slate)', fontSize: '0.9rem', marginLeft: '0.35rem' }}>Live Negotiations  ·  {threads.length} Buyers</span>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', fontFamily: 'monospace' }}>Batch: Tomato Grade A · 500 kg</span>
                    </div>

                    {/* Thread Cards */}
                    {threads.map(thread => {
                        const st = STATUS[thread.status];
                        const isWin = thread.status === 'winning';
                        const isPct = Math.max(0, Math.min(100, thread.priceGapPct));
                        const ringColor = thread.status === 'rejected' ? '#EF4444' : thread.status === 'winning' ? 'var(--emerald)' : '#0070FF';
                        return (
                            <div key={thread.id} style={{
                                background: isWin ? 'linear-gradient(135deg, rgba(80,200,120,0.07) 0%, rgba(46,139,87,0.04))' : 'rgba(255,255,255,0.88)',
                                border: `1.5px solid ${isWin ? 'rgba(80,200,120,0.4)' : thread.status === 'rejected' ? 'rgba(239,68,68,0.15)' : 'rgba(0,112,255,0.15)'}`,
                                borderRadius: 20, padding: '1.1rem 1.25rem',
                                boxShadow: isWin ? '0 8px 32px rgba(80,200,120,0.18)' : '0 2px 12px rgba(44,62,80,0.06)',
                                backdropFilter: 'blur(10px)',
                                position: 'relative', overflow: 'hidden',
                                transition: 'all 0.4s ease'
                            }}>
                                {/* Winning glow edge */}
                                {isWin && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, var(--emerald-light), var(--emerald-dark))', borderRadius: '20px 20px 0 0' }} />}

                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                    {/* Progress Ring */}
                                    <ProgressRing pct={isPct} size={72} stroke={6} color={ringColor} label={`${isPct}%`} sublabel="to target" />

                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        {/* Buyer info */}
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                                            <div>
                                                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--slate)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                    {thread.buyer}
                                                    {thread.bidtrend > 0 && <TrendingUp size={14} style={{ color: 'var(--emerald)' }} />}
                                                    {thread.bidtrend < 0 && <TrendingDown size={14} style={{ color: '#EF4444' }} />}
                                                </div>
                                                <div style={{ fontSize: '0.73rem', color: 'var(--slate-muted)' }}>{thread.type} · {thread.turns} turns</div>
                                            </div>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                                                <div style={{ fontWeight: 900, fontSize: '1.3rem', color: isWin ? 'var(--emerald-dark)' : thread.status === 'rejected' ? '#EF4444' : '#0070FF', fontFamily: 'monospace' }}>₹{thread.currentBid}/kg</div>
                                                <span style={{ background: st.bg, color: st.color, fontSize: '0.7rem', fontWeight: 700, padding: '2px 10px', borderRadius: 999 }}>{st.label}</span>
                                            </div>
                                        </div>

                                        {/* Price bar */}
                                        <div style={{ marginBottom: '0.75rem' }}>
                                            <div style={{ height: 6, borderRadius: 999, background: '#E9EFEC', position: 'relative', overflow: 'hidden' }}>
                                                <div style={{ height: '100%', width: `${Math.max(0, Math.min(100, (thread.currentBid - floorPrice) / (targetPrice - floorPrice) * 100))}%`, background: `linear-gradient(90deg, #E2EBE7, ${ringColor})`, borderRadius: 999, transition: 'width 1s ease' }} />
                                                {/* Target marker */}
                                                <div style={{ position: 'absolute', right: 0, top: -2, width: 2, height: 10, background: 'var(--emerald)', borderRadius: 1 }} />
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--slate-muted)', marginTop: 3, fontFamily: 'monospace' }}>
                                                <span>Floor ₹{floorPrice}</span><span>Target ₹{targetPrice} ★</span>
                                            </div>
                                        </div>

                                        {/* Terminal reasoning log */}
                                        <div style={{
                                            background: '#0F1B14', borderRadius: 10, padding: '0.7rem 0.85rem',
                                            fontFamily: 'monospace', fontSize: '0.72rem', lineHeight: 1.65,
                                            maxHeight: 90, overflowY: 'auto', color: '#A8C5A8',
                                            border: '1px solid rgba(80,200,120,0.15)'
                                        }}>
                                            {thread.logs.map((l, i) => (
                                                <div key={i} style={{ color: l.startsWith('Agent:') || l.includes('✅') ? '#50C878' : l.includes('rejected') || l.includes('❌') ? '#FF6B6B' : '#A8C5A8' }}>
                                                    {l.startsWith('Agent:') ? `> ${l}` : `  ${l}`}
                                                </div>
                                            ))}
                                            {isAgentActive && thread.status === 'active' && (
                                                <div style={{ color: '#0070FF' }} className="" >{'> Waiting for response'}<span style={{ animation: 'blink 1s step-end infinite' }}>_</span></div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* ── Close Deal Button (appears when target hit) ── */}
                    {(isTargetHit || winningThread) && (
                        <div className="animate-slide-up" style={{
                            background: 'linear-gradient(135deg, var(--emerald) 0%, var(--emerald-dark) 100%)',
                            borderRadius: 20, padding: '1.25rem 1.5rem',
                            boxShadow: '0 12px 40px rgba(80,200,120,0.4)',
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}>
                            <div>
                                <div style={{ color: 'white', fontWeight: 800, fontSize: '1rem' }}>
                                    {isTargetHit ? '🎯 Target Price Achieved!' : '🤝 Best Offer Ready'}
                                </div>
                                <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem', marginTop: '0.2rem' }}>
                                    {winningThread?.buyer} · ₹{winningThread?.currentBid}/kg
                                </div>
                            </div>
                            <button onClick={() => setShowContract(true)} style={{
                                background: 'white', color: 'var(--emerald-dark)', fontWeight: 800, fontSize: '0.88rem',
                                padding: '0.7rem 1.4rem', borderRadius: 12, border: 'none', cursor: 'pointer',
                                boxShadow: '0 4px 16px rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', gap: '0.5rem',
                                transition: 'transform 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <FileCheck size={16} /> Confirm & Generate Smart Contract
                            </button>
                        </div>
                    )}
                </div>

                {/* ════════════════════════════════════
            RIGHT: Pooling & Market Intel
        ════════════════════════════════════ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Pooling Widget */}
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(44,62,80,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Users size={16} style={{ color: 'var(--slate)' }} />
                            </div>
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>Farm Pooling</span>
                            <Badge type="navy" style={{ marginLeft: 'auto', fontSize: '0.68rem' }}>5T Contract</Badge>
                        </div>

                        {/* Consolidation bar */}
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--slate)' }}>Consolidation Status</span>
                                <span style={{ fontWeight: 800, fontFamily: 'monospace', color: 'var(--emerald)', fontSize: '0.85rem' }}>{totalSecured}/{poolTarget}T</span>
                            </div>
                            <div style={{ height: 10, background: '#E2EBE7', borderRadius: 999, overflow: 'hidden' }}>
                                <div style={{
                                    height: '100%', width: `${(totalSecured / poolTarget) * 100}%`,
                                    background: 'linear-gradient(90deg, var(--emerald-light), var(--emerald-dark))',
                                    borderRadius: 999, transition: 'width 1s ease',
                                    boxShadow: '0 0 12px rgba(80,200,120,0.5)'
                                }} />
                            </div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--slate-muted)', marginTop: '0.3rem', textAlign: 'right' }}>
                                {((totalSecured / poolTarget) * 100).toFixed(0)}% secured · Need {(poolTarget - totalSecured).toFixed(1)}T more
                            </div>
                        </div>

                        {/* Farm status list */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {poolingFarms.map((f, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 0.6rem', background: i === 0 ? 'rgba(80,200,120,0.06)' : '#F9FBFA', borderRadius: 10, border: `1px solid ${i === 0 ? 'rgba(80,200,120,0.2)' : '#EBF2EE'}` }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: f.color, flexShrink: 0, boxShadow: `0 0 6px ${f.color}80` }} className={f.secured > 0 ? 'animate-pulse-green' : ''} />
                                    <span style={{ flex: 1, fontSize: '0.8rem', fontWeight: 600, color: 'var(--slate)' }}>{f.name}</span>
                                    <span style={{ fontFamily: 'monospace', fontSize: '0.78rem', fontWeight: 700, color: f.secured > 0 ? f.color : 'var(--slate-muted)' }}>
                                        {f.secured > 0 ? `${f.secured}T ✓` : 'Pending…'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Neighbor Radar */}
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                            <Map size={16} style={{ color: '#0070FF' }} />
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>Neighbor Radar</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--slate-muted)', marginLeft: 'auto', fontWeight: 600 }}>3 in range</span>
                        </div>
                        {/* Stylized radar visualization */}
                        <div style={{ position: 'relative', height: 150, background: 'radial-gradient(circle, rgba(0,112,255,0.05) 0%, rgba(0,112,255,0.01) 100%)', borderRadius: 16, border: '1px solid rgba(0,112,255,0.1)' }}>
                            {/* Radar rings */}
                            {[40, 65, 90].map(sz => (
                                <div key={sz} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: sz * 2, height: sz * 2, borderRadius: '50%', border: '1px solid rgba(0,112,255,0.12)' }} />
                            ))}
                            {/* Sweep line */}
                            <div style={{
                                position: 'absolute', top: '50%', left: '50%', width: 72, height: 1,
                                background: 'linear-gradient(90deg, rgba(0,112,255,0.8), transparent)',
                                transformOrigin: 'left center',
                                transform: `rotate(${(tick * 30) % 360}deg)`,
                                transition: isAgentActive ? 'transform 2.9s linear' : 'none'
                            }} />
                            {/* Center dot */}
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 10, height: 10, borderRadius: '50%', background: 'var(--emerald)', boxShadow: '0 0 10px var(--emerald)' }} />
                            {/* Farm dots */}
                            {[
                                { x: '72%', y: '30%', label: 'Ravi', color: '#0070FF' },
                                { x: '28%', y: '40%', label: 'GreenV', color: '#7C3AED' },
                                { x: '60%', y: '72%', label: 'Patil', color: '#9CA3AF' },
                            ].map(d => (
                                <div key={d.label} style={{ position: 'absolute', left: d.x, top: d.y, transform: 'translate(-50%,-50%)' }}>
                                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color, boxShadow: `0 0 8px ${d.color}80`, margin: '0 auto' }} />
                                    <div style={{ fontSize: '0.6rem', color: d.color, fontWeight: 700, textAlign: 'center', marginTop: '0.15rem', whiteSpace: 'nowrap' }}>{d.label}</div>
                                </div>
                            ))}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', textAlign: 'center', marginTop: '0.6rem', fontWeight: 600 }}>
                            Agent contacting neighbors to fill {(poolTarget - totalSecured).toFixed(1)}T gap
                        </div>
                    </div>

                    {/* Market Intel */}
                    <div className="glass-card" style={{ padding: '1.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                            <TrendingUp size={16} style={{ color: 'var(--emerald)' }} />
                            <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--slate)' }}>Market Intel</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                            {[
                                { label: 'Agmarknet Avg (Grade A)', value: '₹27/kg', delta: '+2 today', up: true },
                                { label: 'Competing Sellers', value: '4 active', delta: '-1 vs yesterday', up: false },
                                { label: 'Demand Signal', value: 'High', delta: 'Weekend + festival', up: true },
                                { label: 'LSTM Price Forecast', value: '₹25–29', delta: 'Next 3 days', up: true },
                            ].map(item => (
                                <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0', borderBottom: '1px solid #F0F4F2' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--slate-muted)', fontWeight: 600 }}>{item.label}</div>
                                        <div style={{ fontSize: '0.65rem', color: item.up ? 'var(--emerald)' : '#EF4444', fontWeight: 600 }}>
                                            {item.up ? '▲' : '▼'} {item.delta}
                                        </div>
                                    </div>
                                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: 'var(--slate)', fontFamily: 'monospace' }}>{item.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Smart Contract Modal ── */}
            {showContract && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(44,62,80,0.55)', backdropFilter: 'blur(8px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
                    onClick={() => setShowContract(false)}>
                    <div onClick={e => e.stopPropagation()} className="animate-slide-up" style={{ background: 'white', borderRadius: 24, maxWidth: 480, width: '100%', overflow: 'hidden', boxShadow: '0 30px 80px rgba(0,0,0,0.25)' }}>
                        {/* Header */}
                        <div style={{ background: 'linear-gradient(135deg, var(--slate) 0%, #3a5068)', padding: '1.5rem', textAlign: 'center', position: 'relative' }}>
                            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(80,200,120,0.2)', margin: '0 auto 0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <FileCheck size={28} style={{ color: 'var(--emerald)' }} />
                            </div>
                            <h2 style={{ color: 'white', fontWeight: 900, fontSize: '1.2rem', margin: 0 }}>Smart Contract Draft</h2>
                            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.82rem', marginTop: '0.3rem' }}>Review before confirming on-chain</p>
                        </div>
                        {/* Terms */}
                        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {[
                                ['Buyer', winningThread?.buyer],
                                ['Crop', 'Tomato Grade A · Zero-Residue'],
                                ['Quantity', '200 kg (Batch #TOM-442)'],
                                ['Price Agreed', `₹${winningThread?.currentBid}/kg`],
                                ['Total Value', `₹${(winningThread?.currentBid || 0) * 200}`],
                                ['Purity Clause', 'Zero-Residue Badge Required ✓'],
                                ['Blockchain Hash', '0x4e3...a92b (Pending)'],
                            ].map(([k, v]) => (
                                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #F4F8F6' }}>
                                    <span style={{ fontSize: '0.82rem', color: 'var(--slate-muted)', fontWeight: 600 }}>{k}</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 700, textAlign: 'right', maxWidth: '60%', fontFamily: k === 'Price Agreed' || k === 'Total Value' ? 'monospace' : 'inherit', color: k === 'Total Value' ? 'var(--emerald-dark)' : 'var(--slate)' }}>{v}</span>
                                </div>
                            ))}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginTop: '0.5rem' }}>
                                <Button variant="outline" onClick={() => setShowContract(false)}>Cancel</Button>
                                <Button onClick={() => setShowContract(false)} style={{ background: 'linear-gradient(135deg, var(--emerald), var(--emerald-dark))' }}>
                                    ✓ Confirm on Blockchain
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
