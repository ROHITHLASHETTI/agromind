import { useState } from 'react';
import './App.css';
import { Leaf, ShieldCheck, Activity, Link as LinkIcon, Menu, LayoutDashboard, BrainCircuit, Network, Store } from 'lucide-react';
import { EntryScreen } from './screens/EntryScreen';
import { FarmerDashboard } from './screens/FarmerDashboard';
import { AIGrading } from './screens/AIGrading';
import { GhostBroker } from './screens/GhostBroker';
import { Storefront } from './screens/Storefront';

function App() {
    const [currentScreen, setCurrentScreen] = useState('entry');
    const [userRole, setUserRole] = useState(null);

    const handleLogin = (role) => {
        setUserRole(role);
        setCurrentScreen(role === 'farmer' ? 'dashboard_farmer' : 'storefront');
    };

    const handleLogout = () => {
        setUserRole(null);
        setCurrentScreen('entry');
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'entry': return <EntryScreen onLogin={handleLogin} />;
            case 'dashboard_farmer': return <FarmerDashboard onNavigate={setCurrentScreen} />;
            case 'ai_grading': return <AIGrading />;
            case 'ghost_broker': return <GhostBroker />;
            case 'storefront': return <Storefront />;
            default: return <div>Screen not found</div>;
        }
    };

    const navItems = userRole === 'farmer'
        ? [
            { id: 'dashboard_farmer', icon: <LayoutDashboard size={17} />, label: 'Dashboard' },
            { id: 'ai_grading', icon: <BrainCircuit size={17} />, label: 'AI Grading' },
            { id: 'ghost_broker', icon: <Network size={17} />, label: 'Ghost Broker' },
        ]
        : [{ id: 'storefront', icon: <Store size={17} />, label: 'Marketplace' }];

    return (
        <div className="app-container">
            {/* Sticky Top Navigation */}
            {currentScreen !== 'entry' && (
                <header className="glass-panel" style={{
                    margin: '1rem 1rem 0',
                    padding: '0.9rem 1.75rem',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    position: 'sticky', top: '1rem', zIndex: 100
                }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', color: 'var(--emerald-dark)' }}
                        onClick={() => setCurrentScreen(userRole === 'farmer' ? 'dashboard_farmer' : 'storefront')}>
                        <Leaf size={26} />
                        <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
                            Agro<span style={{ color: 'var(--emerald)' }}>Mind</span>
                        </span>
                    </div>

                    {/* Nav Links */}
                    <nav style={{ display: 'flex', gap: '0.25rem' }}>
                        {navItems.map(item => (
                            <button key={item.id} onClick={() => setCurrentScreen(item.id)} style={{
                                display: 'flex', alignItems: 'center', gap: '0.45rem',
                                padding: '0.55rem 1.1rem', borderRadius: 12, border: 'none', cursor: 'pointer',
                                fontWeight: 600, fontSize: '0.88rem', fontFamily: 'inherit', transition: 'all 0.2s',
                                background: currentScreen === item.id ? 'var(--emerald)' : 'transparent',
                                color: currentScreen === item.id ? 'white' : 'var(--slate-light)',
                                boxShadow: currentScreen === item.id ? '0 4px 12px var(--emerald-glow)' : 'none',
                            }}>
                                {item.icon} {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Role indicator + Exit */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '0.4rem',
                            padding: '0.4rem 1rem', borderRadius: 999,
                            background: 'rgba(255,255,255,0.6)', border: '1px solid #E2EBE7',
                            fontSize: '0.82rem', fontWeight: 700, color: 'var(--slate)'
                        }}>
                            {userRole === 'farmer' ? <><Leaf size={14} style={{ color: 'var(--emerald)' }} /> Farmer</> : <><ShieldCheck size={14} style={{ color: 'var(--slate)' }} /> Buyer</>}
                        </div>
                        <button onClick={handleLogout} style={{
                            fontSize: '0.82rem', fontWeight: 600, color: 'var(--slate-muted)',
                            background: 'none', border: 'none', cursor: 'pointer'
                        }}>Exit</button>
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className="main-content">
                {renderScreen()}
            </main>

            {/* Technical Status Footer */}
            <footer className="glass-panel" style={{
                margin: '0 1rem 1rem', padding: '0.75rem 1.5rem',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.76rem', fontWeight: 600,
                color: 'var(--slate-muted)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="status-dot" />
                    System Health: Optimal
                </div>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {[
                        { label: 'YOLOv12 Active', color: 'var(--emerald)', icon: <Activity size={13} /> },
                        { label: 'LSTM Synced', color: '#3B82F6', icon: <Activity size={13} /> },
                        { label: 'Gemini Agent Online', color: '#7C3AED', icon: <Activity size={13} /> },
                        { label: 'Blockchain Verified', color: 'var(--slate)', icon: <LinkIcon size={12} />, bold: true },
                    ].map(s => (
                        <span key={s.label} style={{
                            display: 'flex', alignItems: 'center', gap: '0.3rem',
                            color: s.bold ? 'var(--slate)' : s.color,
                            fontWeight: s.bold ? 700 : 600
                        }}>
                            <span style={{ color: s.color }}>{s.icon}</span> {s.label}
                        </span>
                    ))}
                </div>
            </footer>
        </div>
    );
}

export default App;
