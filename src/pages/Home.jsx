import React from 'react';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white min-h-screen flex flex-col overflow-hidden relative selection:bg-primary selection:text-white">
      {/* Status Bar Area (Mock) */}
      <div className="w-full h-12 flex items-end justify-between px-6 pb-2 text-xs font-medium z-50">
        <span>9:41</span>
        <div className="flex gap-1">
          <span className="material-icons text-sm">signal_cellular_alt</span>
          <span className="material-icons text-sm">wifi</span>
          <span className="material-icons text-sm">battery_full</span>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 relative flex flex-col h-full pb-24">
        {/* Header Card: User Greeting & Wallet */}
        <header className="mx-4 mt-2 mb-4 p-6 bg-gradient-to-br from-[#d4c5b5] to-[#c2b09e] dark:from-[#3d2e24] dark:to-[#2a1f18] rounded-lg shadow-lg relative overflow-hidden z-20 border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <div className="relative flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-ddd-brown dark:text-orange-100 opacity-80 mb-1">Bonjour, Awa 👋</p>
              <h1 className="text-3xl font-bold text-ddd-brown dark:text-white tracking-tight">2.500 <span className="text-lg font-normal opacity-70">FCFA</span></h1>
            </div>
            <button aria-label="Recharger" className="bg-primary hover:bg-orange-600 text-white p-3 rounded-full shadow-md transition-transform active:scale-95 flex items-center justify-center group">
              <span className="material-icons text-xl group-hover:rotate-180 transition-transform duration-300">add</span>
            </button>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <div className="h-1.5 w-full bg-black/10 dark:bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-primary rounded-full"></div>
            </div>
            <span className="text-xs font-medium text-ddd-brown dark:text-orange-100/70 whitespace-nowrap">Solde Ticket</span>
          </div>
        </header>

        {/* Interactive Map Section */}
        <section className="flex-1 relative w-full overflow-hidden rounded-t-xl bg-gray-900 shadow-inner z-10 min-h-[400px]">
          {/* Map Background Image Placeholder */}
          <div className="absolute inset-0 z-0 opacity-60">
            <img
              alt="Map"
              className="w-full h-full object-cover grayscale brightness-50 contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4EZo0k0QPa0MOIrHEvFVWNAn_oQDumePB28y_KIWy5PYtVx-9yZsOcrXUPEKfyo80mIAS5rUjc1weXVoaV1RSv3SALJinZ5OVmTYv1fjGfwEGMuHL0k7mJr_SRHyuBHne6KMT5oK0U-GFiNJqoLqrVEJvI2dCJ3GHMjd9VQ_pqCT7AYwdWTQGJOEHqzJCemTosTLr26mgabfmvp5bpIBJK98-mPLGKhxlyni01PUfpi83v_GHYEXnxl0fGd3c11I-SVx6zlgl0kQ"
            />
          </div>

          {/* Map UI Overlays */}
          <div className="absolute inset-0 z-10 p-4">
            {/* Bus Line 121 */}
            <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer">
              <div className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border-2 border-white dark:border-gray-800 scale-100 group-hover:scale-110 transition-transform">
                Ligne 121
              </div>
              <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-xl bus-pulse relative z-10">
                <span className="material-icons text-primary">directions_bus</span>
              </div>
              <div className="bg-gray-900/90 backdrop-blur-md text-white text-[10px] font-medium px-2 py-1 rounded-md shadow-sm border border-white/10 mt-1">
                5 min
              </div>
            </div>

            {/* Bus Line 218 */}
            <div className="absolute bottom-1/3 right-1/4 transform translate-x-1/2 translate-y-1/2 flex flex-col items-center gap-1 group cursor-pointer">
              <div className="bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border-2 border-white dark:border-gray-800 scale-100 group-hover:scale-110 transition-transform">
                Ligne 218
              </div>
              <div className="w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-xl relative z-10">
                <span className="material-icons text-gray-500 text-sm">directions_bus</span>
              </div>
              <div className="bg-gray-900/90 backdrop-blur-md text-white text-[10px] font-medium px-2 py-1 rounded-md shadow-sm border border-white/10 mt-1">
                12 min
              </div>
            </div>

            {/* User Location Dot */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-4 h-4 bg-primary border-2 border-white rounded-full shadow-md"></div>
              </div>
            </div>

            {/* Current Stop Pill */}
            <div className="absolute top-4 left-4 right-4">
              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-lg p-3 shadow-lg flex items-center gap-3 border border-gray-200 dark:border-gray-700">
                <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-full">
                  <span className="material-icons text-gray-500 text-sm">place</span>
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Arrêt le plus proche</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate">Place de l'Indépendance</p>
                </div>
              </div>
            </div>
          </div>
          {/* Gradient fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent z-20 pointer-events-none"></div>
        </section>

        {/* Bottom Action Sheet */}
        <section className="relative z-30 -mt-6 bg-background-light dark:bg-background-dark rounded-t-xl px-6 pt-6 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
          <div className="w-12 h-1 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mb-6"></div>
          <div className="flex flex-col gap-6">
            {/* Quick Buy Button */}
            <button
              onClick={() => navigate('/payment')}
              className="w-full bg-primary hover:bg-orange-600 active:scale-[0.98] transition-all text-white py-4 px-6 rounded-lg shadow-lg shadow-orange-500/20 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-2 rounded-full">
                  <span className="material-icons">confirmation_number</span>
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg leading-none">Achat Express</h3>
                  <p className="text-xs text-orange-100 mt-1">Ticket unitaire - Zone 1</p>
                </div>
              </div>
              <span className="material-icons transform group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>

            {/* Quick Links Grid */}
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors group">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-icons text-primary">schedule</span>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Horaires</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors group">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-icons text-primary">alt_route</span>
                </div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Trajets</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
};

export default Home;
