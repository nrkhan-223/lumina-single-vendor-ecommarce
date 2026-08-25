import React, { useState, useEffect, useRef } from 'react';
import { useMessageStore } from '../../stores';
import { Send, User, Radio } from 'lucide-react';

export function AdminMessages() {
  const {
    conversations,
    socketStatus,
    fetchConversations,
    connectToConversation,
    disconnectFromConversation,
    sendMessage,
    markAsRead
  } = useMessageStore();

  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [content, setContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initial fetch of conversations from server
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Set default active conversation if none is selected
  useEffect(() => {
    if (!activeConvId && conversations.length > 0) {
      const firstId = conversations[0].id;
      setActiveConvId(firstId);
      connectToConversation(firstId);
      markAsRead(firstId, 'admin');
    }
  }, [conversations, activeConvId, connectToConversation, markAsRead]);

  // Switch WebSocket room when active conversation changes
  const handleSelectConv = (id: string) => {
    setActiveConvId(id);
    connectToConversation(id);
    markAsRead(id, 'admin');
  };

  const activeConv = conversations.find(c => c.id === activeConvId);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      disconnectFromConversation();
    };
  }, [disconnectFromConversation]);

  // Auto-scroll on new message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConv?.messages?.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !activeConvId) return;
    sendMessage(activeConvId, 'admin', content.trim());
    setContent('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-100px)]">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">Live Messages</h1>
          <p className="text-sm text-zinc-500 mt-1">Real-time WebSocket customer inquiries and direct support.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-xs font-bold uppercase tracking-wider">
          <span
            className={`w-2 h-2 rounded-full ${
              socketStatus === 'connected'
                ? 'bg-emerald-500 animate-pulse'
                : socketStatus === 'connecting'
                ? 'bg-amber-500'
                : 'bg-zinc-400'
            }`}
          />
          <span className="text-zinc-700 dark:text-zinc-300 text-[10px]">
            {socketStatus === 'connected' ? 'WebSocket Active' : socketStatus === 'connecting' ? 'Connecting...' : 'Disconnected'}
          </span>
        </div>
      </div>

      <div className="flex h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        {/* Sidebar */}
        <div className="w-1/3 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50 flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Active Chats</h2>
            <span className="text-[10px] text-zinc-400 font-bold">{conversations.length} total</span>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => handleSelectConv(conv.id)}
                className={`w-full text-left p-4 border-b border-zinc-100 dark:border-zinc-800/60 transition-colors ${
                  activeConvId === conv.id ? 'bg-zinc-100 dark:bg-zinc-800' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white truncate pr-2">{conv.customerName}</span>
                  <span className="text-[10px] text-zinc-400 whitespace-nowrap">
                    {new Date(conv.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-zinc-500 truncate pr-4">
                    {conv.messages && conv.messages.length > 0 ? conv.messages[conv.messages.length - 1].content : 'No messages yet'}
                  </p>
                  {conv.unreadByAdmin > 0 && (
                    <span className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
                      {conv.unreadByAdmin}
                    </span>
                  )}
                </div>
              </button>
            ))}
            {conversations.length === 0 && (
              <div className="p-8 text-center text-sm text-zinc-500">
                <Radio className="w-6 h-6 mx-auto mb-2 text-zinc-400 opacity-60" />
                No conversations yet.
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        {activeConv ? (
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                  <User className="w-4 h-4 text-zinc-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">{activeConv.customerName}</h3>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">{activeConv.customerId}</p>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full">
                WS Channel Ready
              </span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeConv.messages && activeConv.messages.length > 0 ? (
                activeConv.messages.map((msg) => {
                  const isAdmin = msg.senderRole === 'admin';
                  return (
                    <div key={msg.id} className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                          {msg.senderName}
                        </span>
                        <span className="text-[10px] text-zinc-500">
                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <div
                        className={`max-w-[70%] p-4 rounded-2xl text-sm ${
                          isAdmin
                            ? 'bg-black dark:bg-white text-white dark:text-black rounded-tr-sm'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-sm border border-zinc-200/40 dark:border-zinc-700/40'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center text-sm text-zinc-400 mt-12">
                  No messages in this chat yet. Type a response below to start conversation.
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/50">
              <div className="relative flex items-center">
                <input
                  id="admin-reply-input"
                  type="text"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type a reply via WebSocket..."
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full pl-6 pr-14 py-4 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
                />
                <button
                  id="admin-reply-send"
                  type="submit"
                  disabled={!content.trim()}
                  className="absolute right-3 p-2 bg-black dark:bg-white text-white dark:text-black rounded-full disabled:opacity-40 hover:scale-105 transition-transform"
                  aria-label="Send reply"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 text-sm gap-2">
            <Radio className="w-8 h-8 text-zinc-300 dark:text-zinc-700" />
            <p>Select a conversation to start real-time messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
}
