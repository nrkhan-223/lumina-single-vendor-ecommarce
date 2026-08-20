import React, { useState } from 'react';
import { useMessageController } from '../../../controllers';
import { Send, User } from 'lucide-react';

export function AdminMessages() {
  const { conversations, sendMessage, markAsRead } = useMessageController();
  const [activeConvId, setActiveConvId] = useState<string | null>(conversations.length > 0 ? conversations[0].id : null);
  const [content, setContent] = useState('');

  const activeConv = conversations.find(c => c.id === activeConvId);

  const handleSelectConv = (id: string) => {
    setActiveConvId(id);
    markAsRead(id, 'admin');
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || !activeConvId) return;
    sendMessage(activeConvId, 'admin', content.trim());
    setContent('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-100px)]">
      <div className="mb-8">
        <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 dark:text-white">Messages</h1>
        <p className="text-sm text-zinc-500 mt-2">Manage customer inquiries and support.</p>
      </div>

      <div className="flex h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/3 border-r border-zinc-200 dark:border-zinc-800 flex flex-col">
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Conversations</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => handleSelectConv(conv.id)}
                className={`w-full text-left p-4 border-b border-zinc-100 dark:border-zinc-800 transition-colors ${
                  activeConvId === conv.id ? 'bg-zinc-50 dark:bg-zinc-800' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm font-bold">{conv.customerName}</span>
                  <span className="text-[10px] text-zinc-400">
                    {new Date(conv.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-zinc-500 truncate pr-4">
                    {conv.messages.length > 0 ? conv.messages[conv.messages.length - 1].content : 'No messages'}
                  </p>
                  {conv.unreadByAdmin > 0 && (
                    <span className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {conv.unreadByAdmin}
                    </span>
                  )}
                </div>
              </button>
            ))}
            {conversations.length === 0 && (
              <div className="p-8 text-center text-sm text-zinc-500">
                No conversations yet.
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        {activeConv ? (
          <div className="flex-1 flex flex-col">
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                <User className="w-4 h-4 text-zinc-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold">{activeConv.customerName}</h3>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{activeConv.customerId}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeConv.messages.map((msg) => {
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
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-zinc-200 dark:border-zinc-800">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Type a reply..."
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-full pl-6 pr-14 py-4 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!content.trim()}
                  className="absolute right-3 p-2 bg-black dark:bg-white text-white dark:text-black rounded-full disabled:opacity-50 hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500 text-sm">
            Select a conversation to start messaging.
          </div>
        )}
      </div>
    </div>
  );
}
