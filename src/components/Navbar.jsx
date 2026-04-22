import { Search, Bell, Mail, User, Menu, Play, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ toggleSidebar, toggleDarkMode, isDark }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 glass z-50 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-brand-light/50 rounded-full transition-colors lg:block hidden"
        >
          <Menu className="w-5 h-5 text-brand" />
        </button>
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-brand rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-brand/20">
            <Play className="w-5 h-5 text-white fill-current" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand to-brand-accent tracking-tight">
            STREEM
          </span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-lg mx-8">
        <div className="relative w-full group">
          <input 
            type="text" 
            placeholder="Search streams, games, creators..." 
            className="w-full bg-white/50 border border-brand/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:bg-white transition-all duration-300"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleDarkMode}
          className="p-2 hover:bg-brand-light/50 rounded-full transition-colors text-slate-600 mr-2"
        >
          {isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
        </button>

        <div className="hidden sm:flex items-center border-r border-brand/10 pr-3 mr-1 gap-2">
          <button className="p-2 hover:bg-brand-light/50 rounded-full transition-colors relative">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 hover:bg-brand-light/50 rounded-full transition-colors">
            <Mail className="w-5 h-5 text-slate-600" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="btn-ghost hidden sm:block text-sm px-4">Log In</button>
          <button className="btn-primary text-sm px-5 py-2">Sign Up</button>
          <button className="p-1 border-2 border-brand/20 rounded-full hover:border-brand/50 transition-colors ml-2">
            <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center text-brand overflow-hidden">
              <User className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
