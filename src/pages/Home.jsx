import StreamCard from '../components/StreamCard';
import { streams, categories } from '../data/mockData';
import { Play, TrendingUp, Sparkles, ChevronRight, Gamepad2, Music, Users, Palette, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const iconMap = {
    Gamepad2: <Gamepad2 className="w-8 h-8" />,
    Users: <Users className="w-8 h-8" />,
    Music: <Music className="w-8 h-8" />,
    Palette: <Palette className="w-8 h-8" />,
    Trophy: <Trophy className="w-8 h-8" />
  };

  return (
    <div className="p-4 md:p-8 space-y-12">
      {/* Featured Banner */}
      <section className="relative h-[480px] rounded-[2.5rem] overflow-hidden shadow-2xl group">
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          alt="Featured Stream"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-center max-w-2xl text-white">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-12 h-12 glass-dark rounded-2xl flex items-center justify-center text-cyan-300">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs">Featured Live</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black mb-6 leading-tight drop-shadow-2xl"
          >
            THE ULTIMATE <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-white">
              SQUAD SHOWDOWN
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-200/90 mb-8 max-w-md font-medium leading-relaxed"
          >
            Watch the world's best teams compete for the grand prize in the Valorant Global Invitational. High stakes, higher pressure.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <button className="bg-white text-brand font-black px-10 py-4 rounded-2xl flex items-center gap-3 transition-all hover:bg-cyan-50 hover:shadow-xl hover:shadow-brand/20 active:scale-95 group">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white transition-transform group-hover:rotate-12">
                <Play className="fill-current w-4 h-4 ml-0.5" />
              </div>
              WATCH NOW
            </button>
            <div className="flex items-center gap-2 px-6 py-4 glass-dark rounded-2xl text-white/90">
               <div className="flex -space-x-3">
                 {[1,2,3].map(i => (
                   <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+100}`} className="w-8 h-8 rounded-full border-2 border-brand-dark" />
                 ))}
               </div>
               <span className="font-bold text-sm ml-2">52K+ Watching</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Horizontal */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-800">
            <Gamepad2 className="w-7 h-7 text-brand" />
            <h2 className="text-2xl font-black tracking-tight">Top Categories</h2>
          </div>
          <button className="group flex items-center gap-2 text-brand font-bold hover:gap-3 transition-all">
            Browse All <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <motion.div 
              key={cat.name}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-[2rem] bg-gradient-to-br ${cat.color} text-white shadow-xl relative overflow-hidden group cursor-pointer`}
            >
              <div className="absolute -right-4 -bottom-4 opacity-10 transition-transform group-hover:scale-150 rotate-12">
                {iconMap[cat.icon]}
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-10 shadow-inner">
                {iconMap[cat.icon]}
              </div>
              <h3 className="text-xl font-black mb-1 drop-shadow-md">{cat.name}</h3>
              <p className="text-xs text-white/80 font-bold uppercase tracking-wider">2.5K Live</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommended Streams Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-800">
            <TrendingUp className="w-7 h-7 text-brand" />
            <h2 className="text-2xl font-black tracking-tight">Trending Now</h2>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
          {streams.map((stream) => (
            <StreamCard key={stream.id} stream={stream} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
