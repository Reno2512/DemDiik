import React from 'react';
import BottomNav from '../components/BottomNav';

const Profile = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased h-screen flex flex-col overflow-hidden relative selection:bg-primary selection:text-white">
      {/* Main Content Scroll Area */}
      <main className="w-full max-w-md mx-auto flex-1 overflow-y-auto px-6 pb-32 scrollbar-hide pt-8">

        {/* Header / Nav */}
        <header className="flex items-center justify-between py-4 z-10">
          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition">
            <span className="material-icons-round text-black/80 dark:text-white">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Profil</h1>
          <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition text-primary">
            <span className="material-icons-round">edit</span>
          </button>
        </header>

        {/* User Profile Section */}
        <div className="flex flex-col items-center mt-4 mb-8">
          <div className="relative group cursor-pointer">
            <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-primary to-orange-300">
              <img
                alt="Portrait of African man smiling wearing a hat"
                className="w-full h-full rounded-full object-cover border-4 border-background-light dark:border-background-dark"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB01aGucDFth1mHj7NcUEegOOJA1IhHgtUqTvzjwBfC1IzgmDKexrb3_G6C_0I16qNsPjx-TR5G8P5DSOQ3zgZNb9NtOoiwVtZ61wuC5XpStTpJlGNS2rNYuIbwNY0OYPAJGJoxFHqSDkHHU_BR4Lvf66fQxd4_HS4SFfkHe_p14FrTPNrNwULW2NXd7Wa37lXu-nqMf4M4vlXfi4nu2MdKCJYLFs5tzi4mwq7qfeprgXuGEeOsSx0gx5yG8LjIyb70M6a5JsNOh7E"
              />
            </div>
            <div className="absolute bottom-0 right-1 w-8 h-8 bg-surface-dark border-2 border-primary rounded-full flex items-center justify-center">
              <span className="material-icons-round text-primary text-sm">camera_alt</span>
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-bold">Moussa Diop</h2>
          <p className="text-black/50 dark:text-white/50 text-sm font-medium mt-1">+221 77 123 45 67</p>

          <div className="mt-6 flex gap-4 w-full">
            <div className="flex-1 bg-white dark:bg-surface-dark p-3 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
              <span className="text-primary font-bold text-xl">12</span>
              <span className="text-xs text-gray-500 dark:text-white/40 uppercase tracking-wider">Trajets</span>
            </div>
            <div className="flex-1 bg-white dark:bg-surface-dark p-3 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
              <span className="text-primary font-bold text-xl">4.8</span>
              <span className="text-xs text-gray-500 dark:text-white/40 uppercase tracking-wider">Note</span>
            </div>
            <div className="flex-1 bg-white dark:bg-surface-dark p-3 rounded-2xl flex flex-col items-center gap-1 shadow-sm">
              <span className="text-primary font-bold text-xl">Gold</span>
              <span className="text-xs text-gray-500 dark:text-white/40 uppercase tracking-wider">Statut</span>
            </div>
          </div>
        </div>

        {/* Settings Menu */}
        <div className="space-y-4">
          <p className="text-xs font-bold text-primary/80 uppercase tracking-widest pl-2 mb-2">Compte</p>
          <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden divide-y divide-gray-100 dark:divide-white/5 shadow-sm">
            {/* Personal Info */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-round">person</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">Informations Personnelles</p>
                  <p className="text-xs text-gray-500 dark:text-white/40">Nom, email, adresse</p>
                </div>
              </div>
              <span className="material-icons-round text-gray-400 dark:text-white/20">chevron_right</span>
            </button>
            {/* Payment Methods */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-round">account_balance_wallet</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">Moyens de Paiement</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="h-3 px-1.5 rounded-sm bg-[#1DC0F1] text-[8px] font-bold text-white flex items-center">WAVE</span>
                    <span className="h-3 px-1.5 rounded-sm bg-[#FF7900] text-[8px] font-bold text-black flex items-center">OM</span>
                  </div>
                </div>
              </div>
              <span className="material-icons-round text-gray-400 dark:text-white/20">chevron_right</span>
            </button>
          </div>

          <p className="text-xs font-bold text-primary/80 uppercase tracking-widest pl-2 mb-2 mt-6">Préférences</p>
          <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden divide-y divide-gray-100 dark:divide-white/5 shadow-sm">
            {/* Notifications */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-round">notifications</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">Notifications</p>
                  <p className="text-xs text-gray-500 dark:text-white/40">Alertes trajets, promos</p>
                </div>
              </div>
              <span className="material-icons-round text-gray-400 dark:text-white/20">chevron_right</span>
            </button>
            {/* Language */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-round">language</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">Langue</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-500 dark:text-white/60">Wolof</span>
                <span className="material-icons-round text-gray-400 dark:text-white/20">chevron_right</span>
              </div>
            </button>
          </div>

          <p className="text-xs font-bold text-primary/80 uppercase tracking-widest pl-2 mb-2 mt-6">Autre</p>
          <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden divide-y divide-gray-100 dark:divide-white/5 shadow-sm">
            {/* Support */}
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-white/5 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-icons-round">help</span>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 dark:text-white">Aide & Support</p>
                </div>
              </div>
              <span className="material-icons-round text-gray-400 dark:text-white/20">chevron_right</span>
            </button>
          </div>

          {/* Logout */}
          <button className="w-full mt-8 mb-4 py-4 rounded-xl border border-red-500/20 text-red-400 font-semibold hover:bg-red-500/10 transition flex items-center justify-center gap-2">
            <span className="material-icons-round text-lg">logout</span>
            Se déconnecter
          </button>

          <div className="text-center pb-8">
            <p className="text-[10px] text-gray-400 dark:text-white/20 font-medium">Version 2.4.0 (Build 202)</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;
