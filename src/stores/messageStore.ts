import { create } from 'zustand';
import { Conversation, Message } from '../types/messageTypes';
import { ApiClient } from '../api/apiClient';
import { chatSocket, SocketStatus } from '../api/chatSocket';

interface MessageStore {
  conversations: Conversation[];
  activeConversationId: string | null;
  socketStatus: SocketStatus;
  isLoading: boolean;
  error: string | null;
  
  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  connectToConversation: (conversationId: string) => void;
  disconnectFromConversation: () => void;
  sendMessage: (conversationId: string, senderRole: 'customer' | 'admin', content: string) => Promise<void>;
  receiveMessage: (message: Message, conversationId: string) => void;
  markAsRead: (conversationId: string, role: 'customer' | 'admin') => void;
  getOrCreateConversation: (customerId: string, customerName: string) => string;
}

export const useMessageStore = create<MessageStore>((set, get) => ({
  conversations: [],
  activeConversationId: null,
  socketStatus: 'disconnected',
  isLoading: false,
  error: null,

  fetchConversations: async () => {
    set({ isLoading: true });
    try {
      const data = await ApiClient.getConversations();
      if (data && Array.isArray(data)) {
        const mapped = data.map((c: any) => ({
          id: String(c.id),
          customerId: String(c.customer_id),
          customerName: c.customer?.first_name ? `${c.customer.first_name} ${c.customer.last_name || ''}`.trim() : 'Customer',
          updatedAt: c.updated_at || new Date().toISOString(),
          unreadByAdmin: c.unread_by_admin || 0,
          unreadByCustomer: c.unread_by_customer || 0,
          messages: (c.messages || []).map((m: any) => ({
            id: String(m.id),
            senderId: String(m.sender_id),
            senderName: m.sender_role === 'customer' ? 'Customer' : 'Support Team',
            senderRole: m.sender_role,
            content: m.content,
            timestamp: m.created_at || new Date().toISOString(),
          }))
        }));

        set({ conversations: mapped, isLoading: false, error: null });
      } else {
        set({ isLoading: false, error: null });
      }
    } catch (err) {
      console.warn('API failed fetch conversations', err);
      set({ isLoading: false, error: 'Failed to fetch conversations' });
    }
  },

  fetchMessages: async (conversationId: string) => {
    try {
      const msgs = await ApiClient.getMessages(conversationId);
      if (Array.isArray(msgs)) {
        const mappedMsgs: Message[] = msgs.map((m: any) => ({
          id: String(m.id),
          senderId: String(m.sender_id),
          senderName: m.sender_role === 'customer' ? 'Customer' : 'Support Team',
          senderRole: m.sender_role,
          content: m.content,
          timestamp: m.created_at || new Date().toISOString(),
        }));

        set((state) => ({
          conversations: state.conversations.map((conv) => {
            if (conv.id === conversationId) {
              return {
                ...conv,
                messages: mappedMsgs,
                updatedAt: mappedMsgs.length > 0 ? mappedMsgs[mappedMsgs.length - 1].timestamp : conv.updatedAt,
              };
            }
            return conv;
          })
        }));
      }
    } catch (err) {
      console.warn('Failed to fetch messages for conversation:', conversationId, err);
    }
  },

  connectToConversation: (conversationId: string) => {
    const { activeConversationId, fetchMessages, receiveMessage } = get();

    if (activeConversationId === conversationId && chatSocket.getStatus() === 'connected') {
      return;
    }

    set({ activeConversationId: conversationId });

    // Load existing history
    fetchMessages(conversationId);

    // Connect WebSocket
    chatSocket.connect(
      conversationId,
      (incomingMsg) => {
        receiveMessage(incomingMsg, conversationId);
      },
      (status) => {
        set({ socketStatus: status });
      }
    );
  },

  disconnectFromConversation: () => {
    chatSocket.disconnect();
    set({ activeConversationId: null, socketStatus: 'disconnected' });
  },

  receiveMessage: (message: Message, conversationId: string) => {
    set((state) => {
      const convExists = state.conversations.some(c => c.id === conversationId);
      
      if (!convExists) {
        // Create new conversation entry if it doesn't exist
        const newConv: Conversation = {
          id: conversationId,
          customerId: message.senderId,
          customerName: message.senderName,
          messages: [message],
          updatedAt: message.timestamp,
          unreadByAdmin: message.senderRole === 'customer' ? 1 : 0,
          unreadByCustomer: message.senderRole === 'admin' ? 1 : 0,
        };
        return {
          conversations: [newConv, ...state.conversations]
        };
      }

      return {
        conversations: state.conversations.map((conv) => {
          if (conv.id === conversationId) {
            // Idempotency check: don't add duplicate message
            const exists = conv.messages?.some(m => m.id === message.id);
            if (exists) return conv;

            // Also check for temporary optimistic messages with identical content and close timestamp
            const filteredMessages = (conv.messages || []).filter(
              m => !(m.id.startsWith('temp_') && m.content === message.content && m.senderRole === message.senderRole)
            );

            return {
              ...conv,
              messages: [...filteredMessages, message],
              updatedAt: message.timestamp,
              unreadByAdmin: message.senderRole === 'customer' ? conv.unreadByAdmin + 1 : conv.unreadByAdmin,
              unreadByCustomer: message.senderRole === 'admin' ? conv.unreadByCustomer + 1 : conv.unreadByCustomer,
            };
          }
          return conv;
        })
      };
    });
  },

  sendMessage: async (conversationId: string, senderRole: 'customer' | 'admin', content: string) => {
    const tempId = `temp_${Date.now()}`;
    const optimisticMsg: Message = {
      id: tempId,
      senderId: senderRole === 'customer' ? 'cust_me' : 'admin_me',
      senderName: senderRole === 'customer' ? 'You' : 'Support Team',
      senderRole,
      content,
      timestamp: new Date().toISOString(),
    };

    // 1. Optimistic UI update
    set((state) => ({
      conversations: state.conversations.map((conv) => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [...(conv.messages || []), optimisticMsg],
            updatedAt: optimisticMsg.timestamp,
          };
        }
        return conv;
      })
    }));

    // 2. Transmit through WebSocket
    const sent = chatSocket.send(content);

    // If WebSocket wasn't connected yet, ensure connection & attempt resend
    if (!sent) {
      chatSocket.connect(
        conversationId,
        (incomingMsg) => {
          get().receiveMessage(incomingMsg, conversationId);
        },
        (status) => {
          set({ socketStatus: status });
        }
      );
      setTimeout(() => {
        chatSocket.send(content);
      }, 500);
    }
  },

  markAsRead: (conversationId: string, role: 'customer' | 'admin') => set((state) => ({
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

  getOrCreateConversation: (customerId: string, customerName: string) => {
    const state = get();
    const existing = state.conversations.find(c => c.customerId === customerId || c.id === customerId);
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
