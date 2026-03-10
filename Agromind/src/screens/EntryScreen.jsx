import React, { useState } from 'react';
import { Leaf, ShieldCheck, MapPin, Building, Sprout, Hash } from 'lucide-react';
import { Button } from '../components/Button';

export function EntryScreen({ onLogin }) {
    const [selectedRole, setSelectedRole] = useState(null);

    if (!selectedRole) {
        return (
            <div className="animate-slide-up" style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', minHeight: '70vh', gap: '2.5rem'
            }}>
                {/* Hero Section */}
                <div style={{ textAlign: 'center', maxWidth: '560px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: 88, height: 88, borderRadius: '50%',
                        background: 'linear-gradient(135deg, rgba(80,200,120,0.15), rgba(46,139,87,0.12))',
                        marginBottom: '1.5rem', boxShadow: '0 8px 32px rgba(80,200,120,0.2)'
                    }} className="animate-float">
                        <Leaf size={44} style={{ color: 'var(--emerald)' }} />
                    </div>
                    <h1 style={{
                        fontFamily: 'Montserrat, sans-serif', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                        fontWeight: 900, color: 'var(--slate)', marginBottom: '0.75rem', lineHeight: 1.1
                    }}>
                        Agro<span style={{ color: 'var(--emerald)' }}>Mind</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--slate-light)', marginBottom: '1rem' }}>
                        The Agentic AI Agritech Ecosystem
                    </p>
                    <span className="badge badge-emerald" style={{ fontSize: '0.78rem', padding: '0.3rem 1rem' }}>
                        Precision Nature Interface
                    </span>
                </div>

                {/* Role Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', width: '100%', maxWidth: '680px' }}>
                    {/* Farmer Card */}
                    <div className="glass-card" onClick={() => setSelectedRole('farmer')} style={{
                        cursor: 'pointer', border: '2px solid transparent', textAlign: 'center',
                        padding: '2.5rem 2rem', transition: 'all 0.3s cubic-bezier(.34,1.56,.64,1)',
                        position: 'relative', overflow: 'hidden'
                    }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--emerald)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                    >
                        {/* Circuit overlay */}
                        <div style={{
                            position: 'absolute', inset: 0, opacity: 0.04,
                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%232C3E50' stroke-width='1'%3E%3Cpath d='M10 40h20M30 40v-20M30 20h20M50 20v40M50 60h10'/%3E%3Ccircle cx='30' cy='40' r='3' fill='%232C3E50'/%3E%3Ccircle cx='50' cy='20' r='3' fill='%232C3E50'/%3E%3C/g%3E%3C/svg%3E")`,
                        }} />
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%', margin: '0 auto 1.25rem',
                            background: 'linear-gradient(135deg, rgba(80,200,120,0.15), rgba(46,139,87,0.2))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 8px 24px rgba(80,200,120,0.2)'
                        }}>
                            <Leaf size={38} style={{ color: 'var(--emerald-dark)' }} />
                        </div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate)', marginBottom: '0.4rem' }}>Farmer</h2>
                        <p style={{ fontSize: '0.9rem', color: 'var(--slate-muted)' }}>Seller & Producer</p>
                        <div style={{ marginTop: '1.25rem' }}>
                            <span className="badge badge-emerald">AI Grading • Oracle • Ghost Broker</span>
                        </div>
                    </div>

                    {/* Wholesaler Card */}
                    <div className="glass-card" onClick={() => setSelectedRole('buyer')} style={{
                        cursor: 'pointer', border: '2px solid transparent', textAlign: 'center',
                        padding: '2.5rem 2rem', transition: 'all 0.3s cubic-bezier(.34,1.56,.64,1)',
                        position: 'relative', overflow: 'hidden'
                    }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--slate)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
                    >
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%', margin: '0 auto 1.25rem',
                            background: 'linear-gradient(135deg, rgba(44,62,80,0.1), rgba(74,101,122,0.15))',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 8px 24px rgba(44,62,80,0.15)'
                        }}>
                            <ShieldCheck size={38} style={{ color: 'var(--slate)' }} />
                        </div>
                        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate)', marginBottom: '0.4rem' }}>Wholesaler</h2>
                        <p style={{ fontSize: '0.9rem', color: 'var(--slate-muted)' }}>Buyer & Distributor</p>
                        <div style={{ marginTop: '1.25rem' }}>
                            <span className="badge badge-navy">Marketplace • Blockchain • D2C</span>
                        </div>
                    </div>
                </div>

                {/* Trust Indicators */}
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {['YOLOv12 Powered', 'Gemini 1.5 Pro', 'LSTM Forecasting', 'Blockchain Verified'].map(t => (
                        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--slate-muted)', fontWeight: 600 }}>
                            <span className="status-dot" style={{ width: 7, height: 7 }}></span> {t}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Login Form
    return (
        <div className="animate-slide-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
            <div className="glass-card" style={{ width: '100%', maxWidth: 440, padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', top: -60, right: -60, width: 160, height: 160,
                    borderRadius: '50%', background: 'radial-gradient(circle, rgba(80,200,120,0.12), transparent)',
                    pointerEvents: 'none'
                }} />
                <button onClick={() => setSelectedRole(null)} style={{
                    display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem',
                    color: 'var(--slate-muted)', fontWeight: 600, marginBottom: '1.75rem', cursor: 'pointer',
                    background: 'none', border: 'none'
                }}>
                    ← Back to Roles
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
                    {selectedRole === 'farmer'
                        ? <><div style={{ padding: '0.6rem', background: 'rgba(80,200,120,0.12)', borderRadius: 12 }}><Leaf size={24} style={{ color: 'var(--emerald)' }} /></div><div><h2 style={{ fontWeight: 800, fontSize: '1.4rem' }}>Farmer Onboarding</h2><p style={{ fontSize: '0.85rem', margin: 0 }}>Setup your selling profile</p></div></>
                        : <><div style={{ padding: '0.6rem', background: 'rgba(44,62,80,0.08)', borderRadius: 12 }}><Building size={24} style={{ color: 'var(--slate)' }} /></div><div><h2 style={{ fontWeight: 800, fontSize: '1.4rem' }}>Wholesaler Login</h2><p style={{ fontSize: '0.85rem', margin: 0 }}>Access your procurement portal</p></div></>
                    }
                </div>

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
                    onSubmit={(e) => { e.preventDefault(); onLogin(selectedRole); }}>
                    {selectedRole === 'farmer' ? (
                        <>
                            <div>
                                <label className="form-label">Farm Location</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-muted)' }} />
                                    <input required type="text" placeholder="e.g. Nashik, Maharashtra" className="form-input" />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">Primary Crops</label>
                                <div style={{ position: 'relative' }}>
                                    <Sprout size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-muted)' }} />
                                    <input required type="text" placeholder="e.g. Tomato, Bell Peppers" className="form-input" />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">Farm Size (acres)</label>
                                <div style={{ position: 'relative' }}>
                                    <input required type="number" placeholder="e.g. 12" className="form-input" style={{ paddingLeft: '1rem' }} />
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div>
                                <label className="form-label">Company Name</label>
                                <div style={{ position: 'relative' }}>
                                    <Building size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-muted)' }} />
                                    <input required type="text" placeholder="e.g. FreshProduce Pvt. Ltd." className="form-input" />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">GST / Company ID</label>
                                <div style={{ position: 'relative' }}>
                                    <Hash size={17} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--slate-muted)' }} />
                                    <input required type="text" placeholder="e.g. 27AAAAA0000A1Z5" className="form-input" />
                                </div>
                            </div>
                        </>
                    )}
                    <Button type="submit" size="lg" style={{ marginTop: '0.5rem', width: '100%' }}>
                        Enter Dashboard →
                    </Button>
                </form>
            </div>
        </div>
    );
}
