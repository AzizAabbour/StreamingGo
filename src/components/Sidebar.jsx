import { Gamepad2, Users, Music, Palette, Trophy, ChevronRight, Heart, History } from 'lucide-react';
import { categories } from '../data/mockData';

const Sidebar = ({ isOpen }) => {
  const iconMap = {
    Gamepad2: <Gamepad2 className="w-5 h-5" />,
    Users: <Users className="w-5 h-5" />,
    Music: <Music className="w-5 h-5" />,
    Palette: <Palette className="w-5 h-5" />,
    Trophy: <Trophy className="w-5 h-5" />
  };

  return (
    <aside className={`fixed left-0 top-16 bottom-0 glass transition-all duration-300 z-40 overflow-y-auto custom-scrollbar ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="py-6 px-4">
        {isOpen && <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Recommended</h3>}
        
        <div className="space-y-1">
          {categories.slice(0, 5).map((cat) => (
            <button key={cat.name} className={`flex items-center gap-4 w-full p-2 rounded-xl hover:bg-brand/10 text-slate-600 hover:text-brand transition-all group ${!isOpen && 'justify-center'}`}>
              <div className={`p-2 rounded-lg bg-gradient-to-br ${cat.color} text-white shadow-sm group-hover:scale-110 transition-transform`}>
                {iconMap[cat.icon]}
              </div>
              {isOpen && <span className="font-medium">{cat.name}</span>}
              {isOpen && <ChevronRight className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />}
            </button>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-brand/10">
          {isOpen && <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">For You</h3>}
          <div className="space-y-1">
            <button className={`flex items-center gap-4 w-full p-2 rounded-xl hover:bg-brand/10 text-slate-600 transition-all ${!isOpen && 'justify-center'}`}>
              <div className="p-2 text-slate-400"><History className="w-5 h-5" /></div>
              {isOpen && <span className="font-medium">Recent</span>}
            </button>
            <button className={`flex items-center gap-4 w-full p-2 rounded-xl hover:bg-brand/10 text-slate-600 transition-all ${!isOpen && 'justify-center'}`}>
              <div className="p-2 text-slate-400"><Heart className="w-5 h-5" /></div>
              {isOpen && <span className="font-medium">Following</span>}
            </button>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-brand/10">
          {isOpen && <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2">Followed</h3>}
          <div className="space-y-3">
             {[1, 2, 3].map(i => (
               <div key={i} className={`flex items-center gap-3 p-2 rounded-xl hover:bg-brand/5 cursor-pointer ${!isOpen && 'justify-center'}`}>
                 <div className="relative">
                   <img 
                     src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} 
                     className="w-10 h-10 rounded-full border-2 border-white shadow-sm" 
                     alt="avatar"
                   />
                   <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border-2 border-white ring-2 ring-red-500 animate-pulse"></div>
                 </div>
                 {isOpen && (
                   <div className="flex-1 min-w-0">
                     <p className="font-bold text-sm truncate">Streamer_{i}</p>
                     <p className="text-xs text-brand font-medium">1.2K viewers</p>
                   </div>
                 )}
               </div>
             ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
