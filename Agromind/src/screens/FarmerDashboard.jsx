import React from 'react';
import { LineChart, BarChart2, TrendingUp, AlertTriangle, Activity, BrainCircuit } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

export function FarmerDashboard({ onNavigate }) {
    return (
        <div className="animate-slide-up" style={{ paddingBottom: '2rem' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 900, fontFamily: 'Montserrat, sans-serif', color: 'var(--slate)' }}>Dashboard Overview</h1>
                    <p style={{ marginTop: '0.35rem' }}>Welcome back. Your farm intelligence at a glance.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Badge type="navy">LSTM Synced</Badge>
                    <Badge type="emerald">Profile Active</Badge>
                </div>
            </div>

            {/* Quick Action Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                {[
                    { label: 'AI Crop Grading', screen: 'ai_grading', color: 'var(--emerald)', icon: '🌿', desc: 'YOLOv12 quality analysis' },
                    { label: 'Ghost Broker', screen: 'ghost_broker', color: 'var(--slate)', icon: '🤖', desc: 'Autonomous negotiation' },
                    { label: 'Market Oracle', screen: 'ghost_broker', color: '#7C3AED', icon: '📊', desc: 'LSTM crop forecast' },
                ].map(item => (
                    <div key={item.label} className="glass-card" onClick={() => onNavigate(item.screen)} style={{
                        cursor: 'pointer', padding: '1.5rem', textAlign: 'center',
                        borderTop: `4px solid ${item.color}`, transition: 'all 0.3s'
                    }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.12)`; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                    >
                        <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                        <div style={{ fontWeight: 700, color: 'var(--slate)', fontSize: '0.95rem' }}>{item.label}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--slate-muted)', marginTop: '0.25rem' }}>{item.desc}</div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
                {/* Market Oracle Widget */}
                <div className="glass-card" style={{ padding: '1.75rem', position: 'relative', overflow: 'hidden' }}>
                    <div style={{
                        position: 'absolute', top: -40, right: -40, width: 200, height: 200,
                        borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,200,120,0.08), transparent)',
                        pointerEvents: 'none'
                    }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ padding: '0.6rem', background: 'rgba(80,200,120,0.12)', borderRadius: 12 }}>
                            <BrainCircuit size={22} style={{ color: 'var(--emerald-dark)' }} />
                        </div>
                        <div>
                            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', margin: 0 }}>Market Oracle</h3>
                            <p style={{ fontSize: '0.78rem', margin: 0, color: 'var(--slate-muted)' }}>Powered by LSTM Forecasting</p>
                        </div>
                        <Badge type="navy" style={{ marginLeft: 'auto' }}>Live</Badge>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'center' }}>
                        {/* Bar Chart */}
                        <div>
                            <div style={{ fontSize: '0.83rem', fontWeight: 600, color: 'var(--slate)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <BarChart2 size={16} style={{ color: 'var(--emerald)' }} /> Tomato Supply Forecast
                            </div>
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px', height: 160, borderLeft: '2px solid #E2EBE7', borderBottom: '2px solid #E2EBE7', padding: '0 0 8px 12px', position: 'relative' }}>
                                {/* Y-axis labels */}
                                <div style={{ position: 'absolute', left: -30, top: 0, bottom: 8, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '10px', color: 'var(--slate-muted)' }}>
                                    <span>100%</span><span>50%</span><span>0%</span>
                                </div>
                                {[
                                    { label: 'Current', pct: 42, color: 'var(--slate-light)' },
                                    { label: '3-Month', pct: 85, color: '#EF4444', extra: '+40%' },
                                    { label: 'Avg', pct: 60, color: 'var(--emerald)', extra: 'OK' }
                                ].map(b => (
                                    <div key={b.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                                        {b.extra && (
                                            <span style={{ fontSize: 10, fontWeight: 700, color: b.color, marginBottom: 4 }}>{b.extra}</span>
                                        )}
                                        <div className="chart-bar" style={{
                                            width: '100%', height: `${b.pct}%`, background: b.color,
                                            opacity: 0.85, maxWidth: 40
                                        }} />
                                        <span style={{ fontSize: 10, marginTop: 6, color: 'var(--slate-muted)', textAlign: 'center', lineHeight: 1.2 }}>{b.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Alert */}
                        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 16, padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: 8, right: 8, color: 'rgba(239,68,68,0.15)' }}><AlertTriangle size={56} /></div>
                            <Badge type="danger" style={{ marginBottom: '0.75rem' }}>Market Alert</Badge>
                            <p style={{ fontWeight: 700, color: 'var(--slate)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>40% Tomato Oversupply Predicted</p>
                            <p style={{ fontSize: '0.82rem', color: 'var(--slate-light)', marginBottom: '1rem' }}>LSTM models indicate a sharp price drop approaching harvest season.</p>
                            <div style={{ background: 'white', borderRadius: 12, padding: '0.75rem', border: '1px solid rgba(80,200,120,0.2)', display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                                <TrendingUp size={18} style={{ color: 'var(--emerald)', flexShrink: 0, marginTop: 2 }} />
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--emerald-dark)' }}>Shift Recommendation</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--slate-light)', marginTop: '0.25rem' }}>
                                        Switch to <strong>Bell Peppers</strong> for +25% higher margin.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Activity Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {/* Stats */}
                    {[
                        { label: 'Total Batches', value: '12', unit: 'this month', color: 'var(--emerald)' },
                        { label: 'Avg. Grade', value: 'A', unit: 'YOLOv12', color: 'var(--slate)' },
                        { label: 'Negotiations Won', value: '8', unit: 'via Ghost Broker', color: '#7C3AED' },
                    ].map(s => (
                        <div key={s.label} className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Activity size={20} style={{ color: s.color }} />
                            </div>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--slate)', lineHeight: 1 }}>{s.value}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--slate-muted)', marginTop: '0.2rem' }}>{s.label}</div>
                            </div>
                            <span className="badge badge-emerald" style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>{s.unit}</span>
                        </div>
                    ))}

                    {/* Recent Activity */}
                    <div className="glass-card" style={{ padding: '1.25rem', flexGrow: 1 }}>
                        <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem' }}>Recent Activity</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                            {[
                                { dot: 'var(--emerald)', title: 'Ghost Broker Active', sub: 'Negotiating 2 parallel offers' },
                                { dot: 'var(--slate-muted)', title: 'AI Grading Complete', sub: 'Tomato Batch #442: Grade A' },
                                { dot: '#7C3AED', title: 'Pooling Request Sent', sub: '2 neighboring farms joined' },
                            ].map(a => (
                                <div key={a.title} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: a.dot, marginTop: '0.35rem', flexShrink: 0 }}></div>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '0.87rem', color: 'var(--slate)' }}>{a.title}</div>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--slate-muted)' }}>{a.sub}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
