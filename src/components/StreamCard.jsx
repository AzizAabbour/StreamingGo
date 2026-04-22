import { Users, MoreVertical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const StreamCard = ({ stream }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Link to={`/stream/${stream.id}`}>
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg group-hover:shadow-brand/20 group-hover:shadow-xl transition-all duration-300">
          <img 
            src={stream.thumbnail} 
            alt={stream.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="absolute top-3 left-3 flex gap-2">
            <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg flex items-center gap-1 uppercase tracking-wider">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              Live
            </div>
            <div className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg uppercase tracking-wider">
              4K Ultra
            </div>
          </div>
          
          <div className="absolute bottom-3 left-3 text-white text-xs font-medium flex items-center gap-1 transition-transform group-hover:translate-x-1">
            <Users className="w-3.5 h-3.5" />
            {stream.viewers} viewers
          </div>
        </div>
      </Link>

      <div className="mt-4 flex gap-3 px-1">
        <div className="relative group/avatar">
          <img 
            src={stream.avatar} 
            alt={stream.streamer} 
            className="w-12 h-12 rounded-2xl border-2 border-white shadow-md group-hover/avatar:rotate-6 transition-transform"
          />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-brand rounded-full border-2 border-white flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <Link to={`/stream/${stream.id}`}>
            <h3 className="font-bold text-slate-800 line-clamp-1 group-hover:text-brand transition-colors text-base leading-tight">
              {stream.title}
            </h3>
          </Link>
          <div className="flex items-center gap-1.5 mt-1">
            <p className="text-sm font-semibold text-slate-500">{stream.streamer}</p>
            <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
            <p className="text-sm font-medium text-brand/80">{stream.category}</p>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-2">
            {stream.tags.slice(0, 2).map((tag, idx) => (
              <span key={idx} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-brand-light/50 text-brand rounded-full border border-brand/5">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <button className="p-1 text-slate-400 hover:text-brand transition-colors h-fit rounded-lg hover:bg-brand/5">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </motion.div>
  );
};

export default StreamCard;
