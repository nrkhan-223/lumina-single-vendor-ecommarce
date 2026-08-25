import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Radio } from 'lucide-react';
import { useMessageStore } from '../stores';

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    conversations,
    socketStatus,
    sendMessage,
    markAsRead,
    getOrCreateConversation,
    connectToConversation,
    disconnectFromConversation
  } = useMessageStore();
  
  // Default demo customer conversation ID
  const customerId = 'cust_1';
  const customerName = 'Guest User';
  const conversationId = getOrCreateConversation(customerId, customerName);
  
  const conversation = conversations.find(c => c.id === conversationId);
  const messages = conversation?.messages || [];
  const unreadCount = conversation?.unreadByCustomer || 0;

  // Manage WebSocket connection lifecycle when widget opens/closes
  useEffect(() => {
    if (isOpen && conversationId) {
      connectToConversation(conversationId);
      markAsRead(conversationId, 'customer');
    }
  }, [isOpen, conversationId, connectToConversation, markAsRead]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages.length]);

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
        id="chat-toggle-button"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-black dark:bg-white text-white dark:text-black rounded-full shadow-2xl hover:scale-105 transition-transform"
        aria-label="Open support chat"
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
        <div 
          id="chat-window-container"
          className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl rounded-2xl z-50 flex flex-col overflow-hidden transition-colors"
        >
          {/* Header */}
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm tracking-wide uppercase">Lumina Support</h3>
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      socketStatus === 'connected'
                        ? 'bg-emerald-500 animate-pulse'
                        : socketStatus === 'connecting'
                        ? 'bg-amber-500'
                        : 'bg-zinc-400'
                    }`}
                  />
                  <span className="text-zinc-500 text-[9px]">
                    {socketStatus === 'connected' ? 'Live WS' : socketStatus === 'connecting' ? 'Connecting...' : 'Ready'}
                  </span>
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-0.5">Real-time customer support</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-sm text-zinc-500 mt-12 px-4">
                <Radio className="w-8 h-8 mx-auto mb-2 text-zinc-400 opacity-60" />
                <p className="font-semibold text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Live Chat Connected</p>
                <p className="text-xs text-zinc-400 mt-1">Send a message to speak directly with customer care.</p>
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
                          : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-tl-sm border border-zinc-200/50 dark:border-zinc-800/50'
                      }`}
                    >
                      {msg.content}
                    </div>
                    <span className="text-[9px] text-zinc-400 mt-1 uppercase font-bold tracking-widest px-1">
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
                id="chat-message-input"
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Type a message..."
                className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
              />
              <button
                id="chat-message-send"
                type="submit"
                disabled={!content.trim()}
                className="absolute right-2 p-2 text-black dark:text-white disabled:opacity-40 hover:scale-105 transition-transform"
                aria-label="Send message"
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
