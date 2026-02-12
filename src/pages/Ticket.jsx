import React from 'react';
import { useNavigate } from 'react-router-dom';

const Ticket = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display flex flex-col items-center justify-center p-4 antialiased selection:bg-primary selection:text-white">
      {/* Main Container */}
      <div className="w-full max-w-md flex flex-col h-full max-h-[900px]">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 pt-2">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/80"
          >
            <span className="material-icons">arrow_back</span>
          </button>
          <h1 className="text-lg font-semibold text-white tracking-wide">My Ticket</h1>
          <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/80">
            <span className="material-icons">more_horiz</span>
          </button>
        </header>

        {/* Ticket Card Wrapper */}
        <div className="relative w-full flex-grow flex flex-col">
          {/* Glow Effect behind the ticket */}
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-30 pointer-events-none transform scale-90 translate-y-4"></div>

          {/* The Ticket */}
          <div className="relative z-10 bg-[#2d241c] rounded-lg overflow-hidden flex flex-col shadow-2xl border border-white/5">
            {/* Ticket Header Section */}
            <div className="p-6 pb-8 bg-[#362d24] relative">
              {/* DDD Brand/Logo Area */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">
                    D
                  </div>
                  <span className="text-white/60 text-sm font-medium tracking-wider uppercase">Dakar Dem Dikk</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-1.5">
                  <span className="material-icons text-sm">verified</span>
                  <span className="text-xs font-bold uppercase tracking-wide">Validated</span>
                </div>
              </div>

              {/* Route Info */}
              <div className="text-center mt-2">
                <h2 className="text-2xl font-bold text-white mb-1">Urban Route</h2>
                <p className="text-white/40 text-sm">Zone 1 • Dakar Plateau</p>
              </div>
            </div>

            {/* Dashed Divider with Cutouts */}
            <div className="relative h-4 bg-[#2d241c]">
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-background-light dark:bg-background-dark"></div>
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-background-light dark:bg-background-dark"></div>
              <div className="absolute inset-x-8 top-1/2 h-[1px] border-t-2 border-dashed border-white/10"></div>
            </div>

            {/* QR Section (High Contrast) */}
            <div className="p-8 flex flex-col items-center justify-center bg-[#2d241c] flex-grow">
              {/* High Contrast Container for QR */}
              <div className="p-4 bg-white rounded-xl shadow-inner w-full aspect-square max-w-[260px] flex items-center justify-center relative group">
                {/* Simulated QR Code using gradients/patterns */}
                <div
                  className="w-full h-full bg-white relative overflow-hidden"
                  style={{
                    backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
                    backgroundPosition: '0 0, 10px 10px',
                    backgroundSize: '20px 20px'
                  }}
                >
                  {/* QR Data Squares */}
                  <div className="absolute top-0 left-0 w-16 h-16 border-[6px] border-black bg-white flex items-center justify-center">
                    <div className="w-8 h-8 bg-black"></div>
                  </div>
                  <div className="absolute top-0 right-0 w-16 h-16 border-[6px] border-black bg-white flex items-center justify-center">
                    <div className="w-8 h-8 bg-black"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-[6px] border-black bg-white flex items-center justify-center">
                    <div className="w-8 h-8 bg-black"></div>
                  </div>

                  {/* Center Icon/Logo in QR */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center p-1 shadow-lg">
                      <div className="w-full h-full bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">D</div>
                    </div>
                  </div>
                </div>

                {/* Offline Ready Badge */}
                <div className="absolute -bottom-3 bg-white px-2 py-0.5 rounded shadow text-[10px] text-gray-800 font-bold uppercase tracking-wide border border-gray-100 flex items-center gap-1">
                  <span className="material-icons text-[10px]">wifi_off</span> Offline Ready
                </div>
              </div>
              <p className="text-white/30 text-xs mt-6 text-center font-mono">Scan at the terminal entrance</p>
            </div>

            {/* Ticket Footer Details */}
            <div className="p-6 bg-[#362d24] border-t border-white/5">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Total Price</p>
                  <div className="text-3xl font-bold text-primary">150 <span className="text-lg text-primary/70">FCFA</span></div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Validity</p>
                  <div className="text-white font-medium flex items-center gap-1 justify-end">
                    <span className="material-icons text-sm text-primary">timer</span>
                    1 Hour
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/40">
                <span>Ticket ID: #DK-8829-X</span>
                <span>Mar 12, 2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-8 mb-4 w-full">
          <button className="w-full py-4 px-6 bg-primary hover:bg-[#e07b1a] active:bg-[#d06d10] text-background-dark font-bold text-lg rounded-full shadow-lg shadow-primary/20 transition-all transform hover:scale-[1.01] active:scale-[0.98] flex items-center justify-center gap-2 group">
            <span className="material-icons group-hover:animate-bounce">download</span>
            Download Receipt
          </button>
          <p className="text-center text-white/20 text-xs mt-4">
            Problems with your ticket? <a className="text-primary hover:underline" href="#">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
