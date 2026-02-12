import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 w-full bg-white dark:bg-surface-darker border-t border-gray-200 dark:border-white/5 pb-6 pt-2 px-6 rounded-t-lg z-50 backdrop-blur-md bg-opacity-95">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center p-2 transition-colors group ${isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}>
          <span className="material-icons-round text-2xl mb-1 group-hover:-translate-y-1 transition-transform">home</span>
          <span className="text-[10px] font-bold">Home</span>
        </NavLink>

        <NavLink to="/my-tickets" className={({ isActive }) => `flex flex-col items-center p-2 transition-colors group ${isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}>
          <span className="material-icons-round text-2xl mb-1 group-hover:-translate-y-1 transition-transform">confirmation_number</span>
          <span className="text-[10px] font-bold">Tickets</span>
        </NavLink>

        <NavLink to="/validator" className="relative -top-6 bg-primary shadow-lg shadow-primary/40 rounded-full w-14 h-14 flex items-center justify-center border-4 border-background-light dark:border-background-dark transform transition hover:scale-105 active:scale-95">
           <span className="material-icons-round text-white text-3xl">qr_code_scanner</span>
        </NavLink>

        <NavLink to="/payment" className={({ isActive }) => `flex flex-col items-center p-2 transition-colors group ${isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}>
          <span className="material-icons-round text-2xl mb-1 group-hover:-translate-y-1 transition-transform">credit_card</span>
          <span className="text-[10px] font-bold">Pay</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center p-2 transition-colors group ${isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'}`}>
          <span className="material-icons-round text-2xl mb-1 group-hover:-translate-y-1 transition-transform">person</span>
          <span className="text-[10px] font-bold">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;
