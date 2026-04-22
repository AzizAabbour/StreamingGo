import { useState, useEffect, useRef } from 'react';
import { Send, Smile, Info, Settings, Share2, Heart, Shield, MoreHorizontal } from 'lucide-react';
import { chatMessages as initialMessages } from '../data/mockData';

const ChatBox = ({ streamerName }) => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      user: 'You',
      message: input,
      color: '#0EA5E9'
    };

    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full glass border-l-0 rounded-none md:rounded-l-[2rem] overflow-hidden shadow-2xl">
      <div className="p-5 border-b border-brand/10 flex items-center justify-between bg-white/40 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">Live Chat</h3>
            <p className="text-[10px] font-bold text-brand flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse"></span>
              CONNECTED
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-brand/10 rounded-lg transition-colors text-slate-400">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-brand/10 rounded-lg transition-colors text-slate-400">
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className="group animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-start gap-3">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.user}`} 
                className="w-8 h-8 rounded-lg shadow-sm mt-0.5" 
                alt="user"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-black text-xs tracking-tight uppercase" style={{ color: msg.color }}>
                    {msg.user}
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold">12:35 PM</span>
                </div>
                <div className="bg-white/60 group-hover:bg-white transition-colors rounded-2xl rounded-tl-none p-3 shadow-sm border border-brand/5">
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">{msg.message}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="p-5 bg-white/40 border-t border-brand/10">
        <form onSubmit={handleSend} className="relative">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Chating in ${streamerName}'s stream...`}
            className="w-full bg-white border border-brand/10 rounded-2xl py-3.5 pl-4 pr-24 focus:outline-none focus:ring-2 focus:ring-brand/30 transition-all font-medium text-sm shadow-inner"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button type="button" className="p-1.5 hover:bg-brand/5 rounded-lg transition-colors text-slate-400">
              <Smile className="w-5 h-5" />
            </button>
            <button 
              type="submit"
              className="bg-brand text-white p-2 rounded-xl hover:bg-brand-dark transition-all shadow-md active:scale-90"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </form>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-red-500 transition-colors">
              <Heart className="w-3.5 h-3.5" />
              REACT
            </button>
            <button className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-brand transition-colors">
              <Share2 className="w-3.5 h-3.5" />
              SHARE
            </button>
          </div>
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Slow Mode On</p>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
