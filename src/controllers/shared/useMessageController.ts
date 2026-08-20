import { create } from 'zustand';
import { Conversation, Message } from '../../models/messageTypes';

const mockConversations: Conversation[] = [
  {
    id: 'conv_1',
    customerId: 'cust_1',
    customerName: 'Guest User',
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    unreadByAdmin: 0,
    unreadByCustomer: 1,
    messages: [
      {
        id: 'msg_1',
        senderId: 'admin_1',
        senderName: 'Lumina Support',
        senderRole: 'admin',
        content: 'Hello! How can we help you today?',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      }
    ]
  }
];

interface MessageStore {
  conversations: Conversation[];
  sendMessage: (conversationId: string, senderRole: 'customer' | 'admin', content: string) => void;
  markAsRead: (conversationId: string, role: 'customer' | 'admin') => void;
  getOrCreateConversation: (customerId: string, customerName: string) => string;
}

export const useMessageController = create<MessageStore>((set, get) => ({
  conversations: mockConversations,
  
  sendMessage: (conversationId, senderRole, content) => set((state) => {
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      senderId: senderRole === 'customer' ? 'cust_1' : 'admin_1',
      senderName: senderRole === 'customer' ? 'Guest User' : 'Lumina Support',
      senderRole,
      content,
      timestamp: new Date().toISOString(),
    };
    
    return {
      conversations: state.conversations.map((conv) => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...conv.messages, newMsg],
            updatedAt: newMsg.timestamp,
            unreadByAdmin: senderRole === 'customer' ? conv.unreadByAdmin + 1 : conv.unreadByAdmin,
            unreadByCustomer: senderRole === 'admin' ? conv.unreadByCustomer + 1 : conv.unreadByCustomer,
          };
        }
        return conv;
      })
    };
  }),

  markAsRead: (conversationId, role) => set((state) => ({
    conversations: state.conversations.map((conv) => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          unreadByAdmin: role === 'admin' ? 0 : conv.unreadByAdmin,
          unreadByCustomer: role === 'customer' ? 0 : conv.unreadByCustomer,
        };
      }
      return conv;
    })
  })),

  getOrCreateConversation: (customerId, customerName) => {
    const state = get();
    const existing = state.conversations.find(c => c.customerId === customerId);
    if (existing) return existing.id;

    const newId = `conv_${Date.now()}`;
    set({
      conversations: [
        {
          id: newId,
          customerId,
          customerName,
          messages: [],
          updatedAt: new Date().toISOString(),
          unreadByAdmin: 0,
          unreadByCustomer: 0,
        },
        ...state.conversations
      ]
    });
    return newId;
  }
}));
