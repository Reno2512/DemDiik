import React from 'react';

const Validator = () => {

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased h-screen w-full overflow-hidden text-white flex flex-col items-center justify-center relative">
      {/* Camera Viewfinder Background */}
      <div className="absolute inset-0 z-0 bg-neutral-900">
        {/* Simulated Camera Feed Image */}
        <img
          alt="Blurred view of a busy bus terminal with passengers"
          className="w-full h-full object-cover opacity-60"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2l35nhHG0Yv3-dNHH3CuBap7bxIvnAPQolekIQxjCo8Jf7bEbt662W7pmd9BBOms4hPyi21tNlcYvOxybgjsBeqGzxiivuoiiDYUqMfzOgRmDFFy8fefwiZv6P-5Jy3afR9crdoGgEOptR88YZptR3A6ED1pImKmgnAnagDh_dkTUI-zF9crkpynL5OrDghs_nAFRj6FH1extF-Oa7r7sUNc8UVdCsd9bhSrljsn-v2d2nwdOYTq5ocqCTx0N4BZAIuKppoFi8Js"
        />
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 camera-overlay"></div>
      </div>

      {/* Top Status Bar (System & App) */}
      <div className="absolute top-0 w-full px-6 pt-12 pb-4 flex justify-between items-center z-20 bg-gradient-to-b from-neutral-900/80 to-transparent">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-1.5 rounded-full">
            <span className="material-icons-round text-primary text-xl">qr_code_scanner</span>
          </div>
          <span className="font-bold text-lg tracking-wide">DDD Validator</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-neutral-800/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
            <span className="material-icons-round text-green-400 text-sm">wifi</span>
            <span className="text-xs font-medium text-gray-300">Online</span>
          </div>
          <span className="material-icons-round text-white/80">battery_full</span>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 w-full max-w-md h-full flex flex-col justify-center items-center px-6">
        {/* Scanner Frame (Visual Guide) */}
        <div className="relative w-64 h-64 mb-8 group">
          <div className="scanner-corner corner-tl"></div>
          <div className="scanner-corner corner-tr"></div>
          <div className="scanner-corner corner-bl"></div>
          <div className="scanner-corner corner-br"></div>
          {/* Scan Animation Line */}
          <div className="scan-line"></div>
          {/* Focus hint text */}
          <div className="absolute -bottom-10 left-0 w-full text-center">
            <p className="text-sm font-medium text-white/70 bg-black/20 backdrop-blur-md inline-block px-4 py-1 rounded-full">Align QR code within frame</p>
          </div>
        </div>

        {/* Success Validation Card (Overlay) */}
        <div className="bg-neutral-800 border border-white/10 w-full p-5 rounded-lg shadow-2xl relative overflow-hidden backdrop-blur-xl bg-opacity-95 animate-in fade-in zoom-in duration-300">
          {/* Decorative colored strip at top */}
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
          <div className="flex items-start gap-4">
            {/* Passenger Photo */}
            <div className="relative flex-shrink-0">
              <img
                alt="Portrait of a smiling passenger"
                className="w-20 h-20 rounded-full object-cover border-4 border-neutral-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC1yTyrwV5mzn9XyTm-ZWJOqrOvpeiFiXMTMpK2vmtR3Eft-al__NH11j-Q6UwHR68o8f6VMMeebm0f0Lib59S3ROUPdEJUoB-226RibA1oBU09ZhG2JUZ__ORoKefyzLHbXkDhimIyXBWrE68ICaOUGirnbxN4cS0vtuj6Rg8UaOsWNMIRGFLYStSmdviCzaEqG4xsMQ96Gk7kCA4N7FtMAjrp-J1M2dv_vhBsyTTsPkFhohrjYI-TOF06yULysmFgjyOAvQX6r4"
              />
              <div className="absolute -bottom-1 -right-1 bg-green-500 text-neutral-900 rounded-full p-1 border-2 border-neutral-800">
                <span className="material-icons-round text-lg font-bold">check</span>
              </div>
            </div>
            {/* Validation Details */}
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h2 className="text-2xl font-bold text-white leading-none">VALID</h2>
                  <p className="text-green-400 text-xs font-bold tracking-wider mt-1 uppercase">Access Granted</p>
                </div>
                <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-semibold">
                  Monthly
                </span>
              </div>
              <div className="mt-3 space-y-1">
                <p className="text-lg font-medium text-white/90">Moussa Diop</p>
                <p className="text-sm text-gray-400">Student Pass • Zone A-B</p>
              </div>
            </div>
          </div>
          {/* Timestamp Footer inside card */}
          <div className="mt-5 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <span className="material-icons-round text-sm">history</span>
              14:32:05
            </span>
            <span>ID: #882910</span>
          </div>
        </div>
      </main>

      {/* Side Floating Actions */}
      <div className="absolute right-6 bottom-40 z-20 flex flex-col gap-4">
        {/* Flashlight Toggle */}
        <button className="w-12 h-12 rounded-full bg-neutral-800/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white shadow-lg active:scale-95 transition-transform">
          <span className="material-icons-round">flashlight_on</span>
        </button>
        {/* Manual Input FAB */}
        <button className="w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform ring-4 ring-neutral-900/50">
          <span className="material-icons-round text-2xl">keyboard</span>
        </button>
      </div>

      {/* Bottom Status Bar */}
      <div className="absolute bottom-0 w-full z-20">
        <div className="bg-neutral-900/90 backdrop-blur-lg border-t border-white/10 pt-4 pb-8 px-6 rounded-t-xl">
          <div className="flex justify-between items-center mb-2">
            <div>
              <p className="text-xs text-primary font-bold tracking-wider uppercase mb-1">Current Route</p>
              <div className="flex items-center gap-2">
                <span className="bg-white/10 text-white px-2 py-0.5 rounded text-sm font-bold">121</span>
                <span className="text-lg font-bold text-white">Liberté 6 - Plateau</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 font-medium mb-1">Bus Unit</p>
              <p className="text-base font-bold text-white font-mono">DK-402-AA</p>
            </div>
          </div>
          {/* Session Stats */}
          <div className="mt-4 flex gap-3">
            <div className="flex-1 bg-neutral-800 rounded p-2 flex items-center justify-between border border-white/5">
              <span className="text-xs text-gray-400">Session Scans</span>
              <span className="text-sm font-bold text-white">142</span>
            </div>
            <div className="flex-1 bg-neutral-800 rounded p-2 flex items-center justify-between border border-white/5">
              <span className="text-xs text-gray-400">Shift Time</span>
              <span className="text-sm font-bold text-white">04:15</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Validator;
