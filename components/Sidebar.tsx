
import React from 'react';
import { Conversation, UserProfile } from '../types';

interface SidebarProps {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  currentUser: UserProfile;
}

const Sidebar: React.FC<SidebarProps> = ({ conversations, activeId, onSelect, currentUser }) => {
  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200 w-full select-none">
      {/* Search & Header */}
      <div className="p-4 bg-white/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-black tracking-tight">Chats</h1>
            <div className="h-2 w-2 bg-blue-600 rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-gray-100 rounded-full hover:bg-gray-200 transition-all active:scale-90" title="Camera">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              </svg>
            </button>
            <button className="p-2.5 bg-gray-100 rounded-full hover:bg-gray-200 transition-all active:scale-90" title="New Message">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="w-full bg-gray-100/80 border-none rounded-2xl py-2.5 px-10 text-[14px] focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400 font-medium"
          />
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400 absolute left-4 top-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Active Stories */}
      <div className="flex gap-4 overflow-x-auto px-4 py-3 no-scrollbar scroll-smooth">
        <div className="flex flex-col items-center gap-1.5 min-w-[68px] group">
          <div className="relative p-0.5 rounded-full border border-dashed border-gray-300 group-hover:border-blue-500 transition-colors">
             <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
               </svg>
             </div>
          </div>
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Your Story</span>
        </div>
        {conversations.filter(c => c.isOnline).map(conv => (
          <div key={`story-${conv.id}`} className="flex flex-col items-center gap-1.5 min-w-[68px] cursor-pointer group">
            <div className="relative p-0.5 rounded-full ring-2 ring-blue-500 ring-offset-2 group-hover:scale-105 transition-transform">
              <img src={conv.avatar} alt="" className="w-14 h-14 rounded-full object-cover shadow-lg" />
              <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <span className="text-[10px] text-gray-700 font-bold truncate w-full text-center uppercase tracking-tighter">{conv.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1 py-4">
        {conversations.map((conv) => (
          <div 
            key={conv.id}
            onClick={() => onSelect(conv.id)}
            className={`group flex items-center gap-3 px-3 py-3.5 cursor-pointer rounded-2xl transition-all duration-200 relative ${
              activeId === conv.id ? 'bg-blue-600 shadow-xl shadow-blue-600/20' : 'hover:bg-gray-100'
            }`}
          >
            <div className="relative flex-shrink-0">
              <img 
                src={conv.avatar} 
                alt={conv.name} 
                className={`w-14 h-14 rounded-full object-cover border-2 ${activeId === conv.id ? 'border-white/50' : 'border-gray-50'}`} 
              />
              {conv.isOnline && (
                <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <div className="flex items-center gap-1.5">
                  <h3 className={`text-[15px] truncate font-bold ${activeId === conv.id ? 'text-white' : 'text-gray-900'}`}>
                    {conv.name}
                  </h3>
                  {conv.id === 'kala_kopi_ai' && (
                    <span className={`${activeId === conv.id ? 'bg-white/20' : 'bg-red-100 text-red-600'} text-[8px] font-black px-1.5 py-0.5 rounded`}>18+</span>
                  )}
                </div>
                <span className={`text-[10px] whitespace-nowrap ml-2 font-bold ${activeId === conv.id ? 'text-white/70' : 'text-gray-400'}`}>
                  {new Date(conv.lastTimestamp).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
                </span>
              </div>
              <p className={`text-[13px] truncate ${activeId === conv.id ? 'text-white/80' : 'text-gray-500'}`}>
                {conv.lastMessage}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Bar */}
      <div className="p-4 bg-gray-50/50 backdrop-blur-md border-t border-gray-100 flex items-center gap-3">
        <div className="relative group cursor-pointer">
          <img src={currentUser.avatar} alt="Me" className="w-10 h-10 rounded-full shadow-lg ring-2 ring-blue-100 group-hover:ring-blue-300 transition-all" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full"></div>
        </div>
        <div className="flex-1">
          <p className="text-[14px] font-black text-gray-900 leading-none mb-0.5">{currentUser.name}</p>
          <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master User</p>
        </div>
        <div className="flex flex-col items-end opacity-40 hover:opacity-100 transition-opacity">
          <p className="text-[8px] font-black text-slate-400 uppercase leading-none mb-1">Architect</p>
          <p className="text-[11px] font-black text-blue-900 tracking-tighter whitespace-nowrap uppercase">Patwary Sir</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
