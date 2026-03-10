import { useState } from 'react';
import './App.css';
import { Leaf, ShieldCheck, Activity, Link as LinkIcon, Menu } from 'lucide-react';

function App() {
  const [currentScreen, setCurrentScreen] = useState('entry');
  const [userRole, setUserRole] = useState(null); // 'farmer' or 'buyer'

  // Placeholder components for the screens
  const renderScreen = () => {
    switch (currentScreen) {
      case 'entry':
        return <div className="p-8 text-center animate-slide-up">
            <h1 className="text-3xl font-bold mb-4">Welcome to AgroMind</h1>
            <p className="mb-8">Select your role to continue</p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => { setUserRole('farmer'); setCurrentScreen('dashboard_farmer'); }}
                className="glass-card p-6 flex flex-col items-center gap-4 hover:border-[var(--color-emerald)] transition-colors"
              >
                <Leaf size={48} className="text-[var(--color-emerald)]" />
                <span className="font-semibold text-lg">Farmer (Seller)</span>
              </button>
              <button 
                onClick={() => { setUserRole('buyer'); setCurrentScreen('storefront'); }}
                className="glass-card p-6 flex flex-col items-center gap-4 hover:border-[var(--color-slate)] transition-colors"
              >
                <ShieldCheck size={48} className="text-[var(--color-slate)]" />
                <span className="font-semibold text-lg">Wholesaler (Buyer)</span>
              </button>
            </div>
          </div>;
      case 'dashboard_farmer':
        return <div className="animate-slide-up"><h2 className="text-2xl font-bold">Farmer Dashboard</h2><p>Overview of operations.</p></div>;
      case 'storefront':
        return <div className="animate-slide-up"><h2 className="text-2xl font-bold">Storefront</h2><p>Buyer marketplace.</p></div>;
      default:
        return <div>Screen not found</div>;
    }
  };

  return (
    <div className="app-container">
      {/* Top Navigation */}
      {currentScreen !== 'entry' && (
        <header className="glass-panel m-4 px-6 py-4 flex justify-between items-center z-10 sticky top-4">
          <div className="flex items-center gap-2 text-[var(--color-emerald-dark)]">
            <Leaf size={24} />
            <span className="text-xl font-bold">AgroMind</span>
          </div>
          <nav className="hidden md:flex gap-6 font-medium text-[var(--color-slate-light)]">
            {userRole === 'farmer' ? (
              <>
                <button onClick={() => setCurrentScreen('dashboard_farmer')} className={currentScreen === 'dashboard_farmer' ? 'text-[var(--color-emerald)] font-semibold' : 'hover:text-[var(--color-slate)]'}>Dashboard</button>
                <button onClick={() => setCurrentScreen('ai_grading')} className={currentScreen === 'ai_grading' ? 'text-[var(--color-emerald)] font-semibold' : 'hover:text-[var(--color-slate)]'}>AI Grading</button>
                <button onClick={() => setCurrentScreen('ghost_broker')} className={currentScreen === 'ghost_broker' ? 'text-[var(--color-emerald)] font-semibold' : 'hover:text-[var(--color-slate)]'}>Ghost Broker</button>
              </>
            ) : (
               <button onClick={() => setCurrentScreen('storefront')} className={currentScreen === 'storefront' ? 'text-[var(--color-emerald)] font-semibold' : 'hover:text-[var(--color-slate)]'}>Marketplace</button>
            )}
          </nav>
          <button className="md:hidden">
             <Menu size={24} />
          </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className="main-content flex flex-col justify-center">
        {renderScreen()}
      </main>

      {/* Technical Footer */}
      <footer className="glass-panel mt-auto mx-4 mb-4 px-4 py-3 flex flex-wrap justify-between items-center text-xs text-[var(--color-slate-light)] font-medium gap-4">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-[var(--color-emerald)] animate-pulse-green"></div>
           System Health: Optimal
        </div>
        <div className="flex gap-4 flex-wrap justify-center">
          <span className="flex items-center gap-1"><Activity size={14} /> YOLOv12 Active</span>
          <span className="flex items-center gap-1"><Activity size={14} /> LSTM Synced</span>
          <span className="flex items-center gap-1"><Activity size={14} /> Gemini Agent Online</span>
          <span className="flex items-center gap-1 font-semibold text-[var(--color-emerald-dark)]"><LinkIcon size={14} /> Blockchain Verified</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
