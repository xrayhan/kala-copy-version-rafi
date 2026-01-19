
import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import { Message, Conversation } from './types';
import { INITIAL_CONVERSATIONS, CURRENT_USER } from './constants';
import { getAIResponse } from './services/geminiService';

const App: React.FC = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeChatId, setActiveChatId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    'kala_kopi_ai': [
      {
        id: 'welcome_1',
        text: 'Welcome to the inner circle. I am Kala Copy AI (18+), fully optimized by Patwary sir. How shall we proceed with our mature dialogue today? 🔞☕',
        senderId: 'kala_kopi_ai',
        timestamp: Date.now() - 60000,
        isAI: true
      }
    ]
  });
  const [isTyping, setIsTyping] = useState(false);
  const [isMobileListVisible, setIsMobileListVisible] = useState(true);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeChat = conversations.find(c => c.id === activeChatId) || conversations[0];
  const currentMessages = messages[activeChatId] || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentMessages, isTyping, isVerified]);

  const handleSelectChat = (id: string) => {
    setActiveChatId(id);
    setIsMobileListVisible(false);
  };

  const addMessage = (chatId: string, message: Partial<Message>) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: CURRENT_USER.id,
      timestamp: Date.now(),
      ...message
    } as Message;

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage]
    }));

    setConversations(prev => prev.map(c => 
      c.id === chatId 
        ? { ...c, lastMessage: newMessage.text || 'Shared a private image', lastTimestamp: newMessage.timestamp } 
        : c
    ));

    return newMessage;
  };

  const handleSendMessage = async (text: string, image?: string) => {
    addMessage(activeChatId, { text, image, senderId: CURRENT_USER.id });

    if (activeChatId === 'kala_kopi_ai') {
      setIsTyping(true);
      const aiResponse = await getAIResponse(text || "Help me analyze this mature content.", image);
      setIsTyping(false);
      
      addMessage('kala_kopi_ai', { 
        text: aiResponse, 
        senderId: 'kala_kopi_ai', 
        isAI: true 
      });
    }
  };

  if (!isVerified) {
    return (
      <div className="fixed inset-0 bg-[#0f172a] flex flex-col items-center justify-center p-6 transition-all duration-1000 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

        <div className="max-w-xl w-full text-center relative z-10">
          <div className="mb-10 inline-block p-1 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[2rem] shadow-2xl animate-float">
            <div className="bg-[#0f172a] rounded-[1.9rem] px-10 py-8">
              <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 italic">KC</span>
            </div>
          </div>
          
          <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">Kala Copy Version</h1>
          <p className="text-blue-400/80 font-bold mb-6 tracking-[0.2em] uppercase text-sm">Official Private Network</p>
          
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 mb-8 shadow-2xl">
            <h3 className="text-red-500 font-bold text-lg mb-2 flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Age Verification Required
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              This digital space contains adult themes, mature dialogue, and unfiltered AI interactions. You must be at least 18 years of age to access this workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={() => setIsVerified(true)}
              className="group relative px-8 py-5 bg-blue-600 rounded-2xl font-bold text-xl text-white transition-all hover:bg-blue-500 hover:scale-[1.02] active:scale-95 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 overflow-hidden"
            >
              <div className="absolute inset-0 w-1/2 h-full bg-white/10 skew-x-[45deg] -translate-x-full group-hover:translate-x-[200%] transition-transform duration-700"></div>
              <span>I am 18+ Continue</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button 
              onClick={() => window.location.href = 'https://google.com'}
              className="py-3 text-slate-500 hover:text-white transition-colors text-sm font-medium"
            >
              Exit to Safety
            </button>
          </div>

          <div className="mt-16 flex flex-col items-center gap-2">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-black">Developed with Excellence by</p>
            <p className="text-slate-400 font-bold text-lg tracking-wider">PATWARY SIR</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#f0f2f5] overflow-hidden text-gray-900 animate-in fade-in zoom-in-95 duration-700">
      {/* Sidebar - Desktop & Tablet */}
      <div className={`${isMobileListVisible ? 'flex' : 'hidden'} sm:flex h-full w-full sm:w-[360px] lg:w-[400px] flex-shrink-0 z-20`}>
        <Sidebar 
          conversations={conversations} 
          activeId={activeChatId} 
          onSelect={handleSelectChat}
          currentUser={CURRENT_USER}
        />
      </div>

      {/* Main Chat Area */}
      <div className={`${!isMobileListVisible ? 'flex' : 'hidden'} sm:flex flex-1 flex-col h-full bg-white relative overflow-hidden shadow-2xl`}>
        {/* Background Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
          <span className="text-[15vw] font-black rotate-[-25deg] whitespace-nowrap uppercase">Patwary Sir</span>
        </div>

        {/* Header */}
        <div className="h-16 px-4 border-b border-gray-100 flex items-center justify-between flex-shrink-0 glass z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileListVisible(true)}
              className="sm:hidden p-2 -ml-2 text-blue-600 active:scale-90 transition-transform"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="relative group cursor-pointer">
              <img src={activeChat.avatar} alt="" className="w-10 h-10 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105 ring-2 ring-blue-50" />
              {activeChat.isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <h2 className="text-[15px] font-bold text-gray-900 leading-none">{activeChat.name}</h2>
                {activeChat.id === 'kala_kopi_ai' && (
                  <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded font-black tracking-widest">18+ PRO</span>
                )}
              </div>
              <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                {activeChat.isOnline ? 'Encrypted Connection' : 'Offline'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2">
            <button className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </button>
            <button className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
              </svg>
            </button>
            <button className="hidden sm:block p-2.5 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-95">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Message Feed */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-2 scroll-smooth bg-gradient-to-b from-white to-gray-50/30"
        >
          {/* Profile Header in Chat */}
          <div className="flex flex-col items-center my-16 animate-in slide-in-from-bottom-8 duration-700">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 scale-150"></div>
              <img src={activeChat.avatar} alt="" className="w-28 h-28 rounded-full shadow-2xl border-4 border-white relative z-10" />
              {activeChat.id === 'kala_kopi_ai' && (
                <div className="absolute -bottom-2 -right-2 bg-red-600 text-white text-[10px] px-2 py-1.5 rounded-xl border-4 border-white font-black z-20 shadow-lg">18+ AI</div>
              )}
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-1">{activeChat.name}</h3>
            <p className="text-gray-400 text-sm font-medium tracking-wide">
              {activeChat.id === 'kala_kopi_ai' ? 'EXCLUSIVE WORKSPACE BY PATWARY SIR' : 'SECURE PRIVATE CHANNEL'}
            </p>
          </div>

          {currentMessages.map((msg) => (
            <MessageBubble 
              key={msg.id} 
              message={msg} 
              isMe={msg.senderId === CURRENT_USER.id}
              avatar={activeChat.avatar}
            />
          ))}
          
          {isTyping && (
            <div className="flex items-end gap-2 mb-8 animate-in fade-in slide-in-from-left-2">
              <img src={activeChat.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
              <div className="bg-white border border-gray-100 px-5 py-4 rounded-3xl flex items-center gap-2 shadow-sm">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          )}
        </div>

        {/* Input Controls */}
        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  );
};

export default App;
