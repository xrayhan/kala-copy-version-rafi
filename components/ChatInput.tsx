
import React, { useState, useRef } from 'react';

interface ChatInputProps {
  onSend: (text: string, image?: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend }) => {
  const [text, setText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (text.trim() || selectedImage) {
      onSend(text, selectedImage || undefined);
      setText('');
      setSelectedImage(null);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-white/80 backdrop-blur-xl border-t border-gray-100">
      {selectedImage && (
        <div className="relative inline-block mb-3 p-1 bg-white rounded-2xl shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300">
          <img 
            src={selectedImage} 
            alt="preview" 
            className="h-24 w-24 object-cover rounded-xl" 
          />
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute -top-3 -right-3 bg-black text-white rounded-full p-1.5 shadow-lg hover:scale-110 transition-transform"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      <div className="flex items-center gap-2 max-w-5xl mx-auto">
        <div className="flex items-center gap-1 pr-2">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-90"
            title="Attach Private Media"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
          <button className="hidden sm:block p-2.5 text-blue-600 hover:bg-blue-50 rounded-full transition-all active:scale-90" title="Voice Message">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 bg-gray-100 rounded-[1.5rem] px-5 py-2.5 border border-transparent focus-within:bg-white focus-within:border-blue-200 focus-within:ring-4 focus-within:ring-blue-100 transition-all duration-300">
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Securely type a message..."
            className="w-full bg-transparent focus:outline-none text-[15px] text-gray-800 placeholder-gray-400 font-medium"
          />
        </div>

        <button 
          onClick={handleSend}
          disabled={!text.trim() && !selectedImage}
          className={`p-3 rounded-full transition-all duration-300 shadow-lg active:scale-90 ${
            text.trim() || selectedImage 
              ? 'bg-blue-600 text-white shadow-blue-500/30' 
              : 'bg-gray-100 text-gray-300 shadow-none'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>

        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageChange} 
          className="hidden" 
          accept="image/*"
        />
      </div>
    </div>
  );
};

export default ChatInput;
