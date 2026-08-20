import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { useMessageController } from '../../controllers';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { conversations, sendMessage, markAsRead, getOrCreateConversation } = useMessageController();
  
  // For demo purposes, act as a guest customer
  const customerId = 'cust_1';
  const customerName = 'Guest User';
  const conversationId = getOrCreateConversation(customerId, customerName);
  
  const conversation = conversations.find(c => c.id === conversationId);
  const messages = conversation?.messages || [];
  const unreadCount = conversation?.unreadByCustomer || 0;

  useEffect(() => {
    if (isOpen) {
      markAsRead(conversationId, 'customer');
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [isOpen, messages.length, conversationId, markAsRead]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    sendMessage(conversationId, 'customer', content.trim());
    setContent('');
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-black dark:bg-white text-white dark:text-black rounded-full shadow-2xl hover:scale-105 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6" /> : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            {unreadCount > 0 && !isOpen && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-2xl z-50 flex flex-col overflow-hidden transition-colors">
          {/* Header */}
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-sm tracking-wide uppercase">Lumina Support</h3>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Typically replies in a few hours</p>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-sm text-zinc-500 mt-10">
                Send us a message and we'll get back to you as soon as possible.
              </div>
            ) : (
              messages.map((msg) => {
                const isCustomer = msg.senderRole === 'customer';
                return (
                  <div key={msg.id} className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        isCustomer
                          ? 'bg-black dark:bg-white text-white dark:text-black rounded-tr-sm'
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-tl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="text-[10px] text-zinc-400 mt-1 uppercase font-bold tracking-widest">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <div className="relative flex items-center">
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type your message..."
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
              />
              <button
                type="submit"
                disabled={!content.trim()}
                className="absolute right-2 p-2 text-black dark:text-white disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
