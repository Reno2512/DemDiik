import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

const MyTickets = () => {
  const [activeTab, setActiveTab] = useState('active');
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased min-h-screen flex flex-col overflow-hidden selection:bg-primary selection:text-white">
      {/* Header Section */}
      <header className="px-6 pt-12 pb-4 flex justify-between items-center z-10 sticky top-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <h1 className="text-3xl font-extrabold tracking-tight">My Tickets</h1>
        <button className="p-2 rounded-full bg-surface-darker hover:bg-white/10 transition-colors">
          <span className="material-icons-round text-primary">add</span>
        </button>
      </header>

      {/* Segmented Control */}
      <div className="px-6 pb-6">
        <div className="bg-gray-200 dark:bg-surface-dark p-1.5 rounded-full flex relative">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-3 px-6 rounded-full text-sm font-bold shadow-lg transition-all transform ${activeTab === 'active' ? 'bg-primary text-white scale-[1.02]' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-colors ${activeTab === 'history' ? 'bg-primary text-white scale-[1.02] shadow-lg' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
          >
            History
          </button>
        </div>
      </div>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-32 space-y-8">

        {activeTab === 'active' && (
          <section>
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-lg font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-xs">Current Trips</h2>
              <span className="text-xs font-medium text-primary cursor-pointer hover:underline">Refresh</span>
            </div>

            {/* Card 1: Active Ticket */}
            <div className="relative bg-white dark:bg-surface-dark rounded-lg p-6 shadow-xl border border-gray-100 dark:border-white/5 overflow-hidden group mb-6 cursor-pointer" onClick={() => navigate('/ticket')}>
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Bus</span>
                    <span className="bg-green-500/20 text-green-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Valid
                    </span>
                  </div>
                  <h3 className="text-4xl font-extrabold mt-2 text-gray-900 dark:text-white">Line 121</h3>
                </div>
                {/* QR Thumbnail */}
                <div className="w-16 h-16 bg-white rounded-xl p-1 shadow-sm cursor-pointer hover:scale-105 transition-transform">
                  <img
                    alt="QR Code Ticket"
                    className="w-full h-full object-cover rounded opacity-90"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwGwytplzGrRSauxNsBH-QtVa22CJmci64dUBEHqmOtlh7hAXss7YZzyJTOagJ7EgNwiTp7RBSxUs92z6SZGQTjeEuBEfT4VTG0wvt-bGZe-q1ph4vj3PHAr2zwcdwBr-fc7dSn_MVYumNxiBx44aFwhxVmV416xPcvIbrpdGOmsIJcFYBDVxWnrceFV1aF5sYGxc95Efdyzu6mYdH6_yxT3gplfnMtGiLZO1hg_OiVt4RDtKFEM0473eKF_C6_G2mLU2vCdZKajI"
                  />
                </div>
              </div>
              {/* Route Details */}
              <div className="flex flex-col gap-4 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-3 h-3 rounded-full border-2 border-primary bg-background-light dark:bg-background-dark"></div>
                    <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-700"></div>
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                  <div className="flex flex-col justify-between h-14">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">From</p>
                      <p className="text-sm font-bold">Terminus Ouakam</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">To</p>
                      <p className="text-sm font-bold">Plateau Centre-Ville</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Footer / Timer */}
              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/10 flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Expires in</p>
                  <p className="text-xl font-display font-bold text-primary">00:14:59</p>
                </div>
                <button className="bg-primary hover:bg-primary-dark text-white p-3 rounded-full shadow-lg shadow-primary/30 transition-all active:scale-95">
                  <span className="material-icons-round text-xl">qr_code_scanner</span>
                </button>
              </div>
            </div>

            {/* Card 2: Upcoming Ticket */}
            <div className="relative bg-white dark:bg-surface-dark rounded-lg p-6 shadow-xl border border-gray-100 dark:border-white/5 overflow-hidden group">
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Express</span>
                    <span className="bg-gray-500/20 text-gray-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Not Activated
                    </span>
                  </div>
                  <h3 className="text-3xl font-extrabold mt-2 text-gray-900 dark:text-white">AIBD Airport</h3>
                </div>
                <div className="w-12 h-12 bg-surface-darker rounded-full flex items-center justify-center border border-white/5">
                  <span className="material-icons-round text-gray-500">flight</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Valid for <span className="text-white font-bold">24h</span> upon activation
                </div>
                <button className="text-primary text-sm font-bold hover:text-white transition-colors">Activate Now</button>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'history' && (
          <section>
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-lg font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-xs">History</h2>
            </div>
            <div className="space-y-3">
              {/* History Item 1 */}
              <div className="bg-white dark:bg-surface-dark p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-surface-darker flex items-center justify-center text-gray-400">
                    <span className="material-icons-round text-sm">directions_bus</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Line 10</h4>
                    <p className="text-xs text-gray-500">Sept 24, 08:30 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 dark:text-white">500 F</p>
                  <p className="text-xs text-green-500 flex items-center justify-end gap-1">
                    <span className="material-icons-round text-[10px]">check_circle</span> Used
                  </p>
                </div>
              </div>
              {/* History Item 2 */}
              <div className="bg-white dark:bg-surface-dark p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-white/5 opacity-70">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-surface-darker flex items-center justify-center text-gray-400">
                    <span className="material-icons-round text-sm">directions_bus</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Line 218</h4>
                    <p className="text-xs text-gray-500">Sept 22, 06:15 PM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 dark:text-white">500 F</p>
                  <p className="text-xs text-gray-500">Expired</p>
                </div>
              </div>
              {/* History Item 3 */}
              <div className="bg-white dark:bg-surface-dark p-4 rounded-xl flex items-center justify-between border border-gray-100 dark:border-white/5 opacity-70">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-surface-darker flex items-center justify-center text-gray-400">
                    <span className="material-icons-round text-sm">local_activity</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Day Pass</h4>
                    <p className="text-xs text-gray-500">Sept 20, 09:00 AM</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 dark:text-white">1500 F</p>
                  <p className="text-xs text-gray-500">Expired</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-28 right-6 z-40">
        <button className="bg-primary text-white w-14 h-14 rounded-full shadow-xl shadow-primary/40 flex items-center justify-center transform hover:scale-110 transition-transform duration-200 border-4 border-background-dark">
          <span className="material-icons-round text-2xl">add</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default MyTickets;
