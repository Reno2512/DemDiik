import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Payment = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('om');

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-white font-display min-h-screen flex flex-col items-center justify-center p-4 selection:bg-primary selection:text-white">
      <div className="w-full max-w-md h-full min-h-[800px] bg-background-light dark:bg-background-dark flex flex-col relative overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between p-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <span className="material-icons-round text-xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Direct Purchase</h1>
          <button className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center">
            <span className="material-icons-round text-xl text-white/60">more_vert</span>
          </button>
        </header>

        <main className="flex-1 flex flex-col px-6 space-y-8 overflow-y-auto scrollbar-hide pb-32">
          {/* Ticket Card */}
          <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-card-dark border border-white/5">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <span className="material-icons-round text-9xl">confirmation_number</span>
            </div>
            <div className="p-6 relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-1">
                <span className="material-icons-round text-primary text-3xl">directions_bus</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Ticket Urbain</h2>
                <p className="text-white/60 text-sm font-medium">Zone 1 • Dakar Center</p>
              </div>
              <div className="w-full h-px bg-white/10 my-2"></div>
              <div className="flex flex-col items-center">
                <p className="text-xs text-white/40 uppercase tracking-widest font-semibold mb-1">Total to Pay</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-primary">150</span>
                  <span className="text-xl font-medium text-white/60">FCFA</span>
                </div>
              </div>
            </div>
            {/* Cutout Effect */}
            <div className="relative h-4 bg-card-dark-lighter">
              <div className="absolute -top-2 left-0 w-full h-4 flex justify-between px-2">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-4 h-4 rounded-full bg-background-light dark:bg-background-dark"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wide">Select Payment Method</h3>
              <span className="text-xs text-primary font-medium">Secure Payment</span>
            </div>
            <div className="flex flex-col gap-4">
              {/* Orange Money */}
              <button
                onClick={() => setSelectedMethod('om')}
                className={`relative group w-full h-20 rounded-2xl bg-card-dark border-2 transition-all flex items-center px-4 justify-between shadow-lg shadow-black/20 ${selectedMethod === 'om' ? 'border-primary hover:bg-card-dark-lighter' : 'border-transparent opacity-80 hover:opacity-100 hover:border-primary/50'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                    <div className="w-full h-full bg-[#FF6600] flex items-center justify-center font-bold text-white text-xs">OM</div>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-base font-bold text-white/90">Orange Money</span>
                    <span className="text-xs text-white/50">Ending in ••45</span>
                  </div>
                </div>
                {selectedMethod === 'om' ? (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md">
                    <span className="material-icons-round text-white text-sm font-bold">check</span>
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-primary/50"></div>
                )}
              </button>

              {/* Wave */}
              <button
                onClick={() => setSelectedMethod('wave')}
                className={`relative group w-full h-20 rounded-2xl bg-card-dark border-2 transition-all flex items-center px-4 justify-between shadow-lg shadow-black/20 ${selectedMethod === 'wave' ? 'border-primary hover:bg-card-dark-lighter' : 'border-transparent opacity-80 hover:opacity-100 hover:border-primary/50'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#1DC0F1] rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                    <div className="w-full h-full bg-[#1DC0F1] flex items-center justify-center font-bold text-white text-xs">W</div>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-base font-bold text-white/90">Wave Mobile Money</span>
                    <span className="text-xs text-white/50">Direct Charge</span>
                  </div>
                </div>
                {selectedMethod === 'wave' ? (
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-md">
                    <span className="material-icons-round text-white text-sm font-bold">check</span>
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-white/20 group-hover:border-primary/50"></div>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center pt-8 opacity-40">
            <span className="material-icons-round text-3xl mb-2">lock</span>
            <p className="text-xs text-center max-w-[200px]">Transactions are encrypted and secured end-to-end.</p>
          </div>
        </main>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark via-background-dark to-transparent z-50">
          <button
            onClick={() => navigate('/ticket')} // Navigate to ticket on confirm
            className="w-full h-14 bg-primary hover:bg-[#ff9d40] active:scale-[0.98] transition-all rounded-full flex items-center justify-center shadow-lg shadow-primary/25 group"
          >
            <span className="text-white font-bold text-lg tracking-wide mr-2">Confirm Purchase</span>
            <span className="material-icons-round text-white group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
