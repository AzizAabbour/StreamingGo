import { Users, Heart, Share2, MoreHorizontal, ShieldCheck, Play, Pause, Volume2, VolumeX, Maximize, Settings, Clock, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StreamPage = () => {
  const { id } = useParams();
  const stream = streams.find(s => s.id === parseInt(id)) || streams[0];
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [uptime, setUptime] = useState('02:45:12');

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);
  
  const handleFullScreen = () => {
    const elem = document.getElementById('video-player');
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
      {/* Video Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50">
        <div className="p-4 md:p-8 space-y-6">
          <div 
            id="video-player"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
            className="relative aspect-video bg-black rounded-[2.5rem] overflow-hidden shadow-2xl group cursor-pointer"
          >
            <img 
              src={stream.thumbnail} 
              className={`w-full h-full object-cover transition-opacity duration-700 ${isPlaying ? 'opacity-80' : 'opacity-40'}`}
              alt="Stream Content"
            />
            
            <AnimatePresence>
              {!isPlaying && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  className="absolute inset-0 flex items-center justify-center z-10"
                  onClick={togglePlay}
                >
                  <div className="w-24 h-24 bg-brand/90 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand/50 hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 fill-current ml-2" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.div 
              animate={{ opacity: showControls || !isPlaying ? 1 : 0 }}
              className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20"
            >
               <div className="flex items-center justify-between text-white">
                 <div className="flex items-center gap-6">
                   <button onClick={togglePlay} className="hover:text-brand transition-colors transform active:scale-90">
                     {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current" />}
                   </button>
                   
                   <div className="flex items-center gap-4 group/vol">
                     <button onClick={toggleMute} className="hover:text-brand transition-colors">
                       {isMuted || volume === 0 ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                     </button>
                     <div className="w-24 h-1.5 bg-white/20 rounded-full overflow-hidden relative cursor-pointer">
                       <div 
                         className="h-full bg-brand transition-all duration-300" 
                         style={{ width: isMuted ? '0%' : `${volume}%` }}
                       ></div>
                     </div>
                   </div>
                   
                   <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-brand">
                     <Clock className="w-4 h-4" />
                     {uptime}
                   </div>
                 </div>

                 <div className="flex items-center gap-6">
                   <div className="flex items-center gap-2 text-[10px] font-black bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                     <Activity className="w-3 h-3 text-emerald-400" />
                     EXCELLENT QUALITY
                   </div>
                   <Settings className="w-6 h-6 hover:rotate-45 transition-transform cursor-pointer hover:text-brand" />
                   <Maximize onClick={handleFullScreen} className="w-6 h-6 hover:scale-110 transition-transform cursor-pointer hover:text-brand" />
                 </div>
               </div>
            </motion.div>

            {/* Live Indicator */}
            <div className="absolute top-6 left-6 flex gap-3 z-20">
              <div className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-lg shadow-xl flex items-center gap-2 uppercase tracking-tighter">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                LIVE
              </div>
              <div className="glass-dark text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-tighter shadow-xl">
                {stream.viewers} VIEWERS
              </div>
            </div>
          </div>

          {/* Stream Info Area */}
          <div className="glass rounded-[2.5rem] p-6 shadow-xl border-white/50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <img 
                    src={stream.avatar} 
                    className="w-20 h-20 rounded-[2rem] border-4 border-white shadow-lg ring-2 ring-brand/10" 
                    alt={stream.streamer} 
                  />
                  <div className="absolute -bottom-1 -right-1 bg-red-500 text-white text-[10px] font-black px-2 py-0.5 rounded-lg border-2 border-white uppercase tracking-tighter">
                    LIVE
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">{stream.streamer}</h1>
                    <ShieldCheck className="w-5 h-5 text-brand fill-brand/10" />
                  </div>
                  <p className="text-brand font-bold text-sm mb-3 flex items-center gap-2">
                    {stream.category} 
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                    <span className="text-slate-500">5 hours live</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {stream.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-brand-light/50 text-brand text-[10px] font-black uppercase tracking-widest rounded-full border border-brand/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="btn-primary flex items-center gap-2 !rounded-2xl px-8 shadow-brand/20">
                  <Heart className="w-4 h-4 fill-current" />
                  FOLLOW
                </button>
                <div className="flex items-center border border-brand/10 rounded-2xl overflow-hidden bg-white/50">
                  <button className="px-6 py-3 font-black text-sm text-slate-700 hover:bg-brand/10 transition-colors">SUBSCRIBE</button>
                  <div className="w-px h-6 bg-brand/10"></div>
                  <button className="px-4 py-3 text-slate-700 hover:bg-brand/10 transition-colors"><Share2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-brand/10">
               <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">{stream.title}</h2>
                  <div className="flex items-center gap-2 text-red-500 font-black text-sm bg-red-50/50 px-4 py-2 rounded-xl">
                    <Users className="w-4 h-4" />
                    {stream.viewers} VIEWERS
                  </div>
               </div>
               <p className="text-slate-600 leading-relaxed font-medium">
                 Welcome to the official stream! We're playing {stream.category} today and trying to reach a new rank. Make sure to follow and join the discord for more updates on our schedule and community events!
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Sidebar */}
      <div className="hidden lg:block w-[400px] bg-white">
        <ChatBox streamerName={stream.streamer} />
      </div>
    </div>
  );
};

export default StreamPage;
