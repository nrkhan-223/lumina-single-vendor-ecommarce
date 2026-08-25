import { Message } from '../types/messageTypes';

export type SocketStatus = 'connected' | 'connecting' | 'disconnected' | 'error';

export interface RawSocketMessage {
  id: string;
  conversation_id: string;
  sender_id: string;
  sender_role: 'customer' | 'admin';
  content: string;
  created_at: string;
}

class ChatSocketService {
  private socket: WebSocket | null = null;
  private currentConversationId: string | null = null;
  private onMessageCallback: ((message: Message) => void) | null = null;
  private onStatusCallback: ((status: SocketStatus) => void) | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectTimer: any = null;
  private isIntentionallyClosed = false;

  private getWsUrl(conversationId: string): string {
    const rawApiUrl = (import.meta as any).env.VITE_API_URL || 'http://localhost:8000/api/v1';
    const token = localStorage.getItem('access_token') || 'guest_token';

    let wsBaseUrl: string;
    if (rawApiUrl.startsWith('http://') || rawApiUrl.startsWith('https://')) {
      wsBaseUrl = rawApiUrl.replace(/^http/, 'ws');
    } else if (rawApiUrl.startsWith('/')) {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      wsBaseUrl = `${protocol}//${window.location.host}${rawApiUrl}`;
    } else {
      wsBaseUrl = `ws://localhost:8000/api/v1`;
    }

    return `${wsBaseUrl}/chat/ws/${conversationId}?token=${encodeURIComponent(token)}`;
  }

  public connect(
    conversationId: string,
    onMessage: (message: Message) => void,
    onStatusChange?: (status: SocketStatus) => void
  ) {
    // If already connected to the same conversation, keep it
    if (this.socket && this.currentConversationId === conversationId && this.socket.readyState === WebSocket.OPEN) {
      this.onMessageCallback = onMessage;
      if (onStatusChange) {
        this.onStatusCallback = onStatusChange;
        onStatusChange('connected');
      }
      return;
    }

    // Clean up any existing connection
    this.disconnect();

    this.isIntentionallyClosed = false;
    this.currentConversationId = conversationId;
    this.onMessageCallback = onMessage;
    this.onStatusCallback = onStatusChange || null;

    this.initiateSocket();
  }

  private initiateSocket() {
    if (!this.currentConversationId) return;

    this.notifyStatus('connecting');

    try {
      const url = this.getWsUrl(this.currentConversationId);
      this.socket = new WebSocket(url);

      this.socket.onopen = () => {
        this.reconnectAttempts = 0;
        this.notifyStatus('connected');
      };

      this.socket.onmessage = (event: MessageEvent) => {
        try {
          const data: RawSocketMessage = JSON.parse(event.data);
          const parsedMessage: Message = {
            id: data.id,
            senderId: data.sender_id,
            senderName: data.sender_role === 'customer' ? 'Customer' : 'Support Team',
            senderRole: data.sender_role,
            content: data.content,
            timestamp: data.created_at || new Date().toISOString(),
          };

          if (this.onMessageCallback) {
            this.onMessageCallback(parsedMessage);
          }
        } catch {
          // If message is plain string
          if (this.onMessageCallback && this.currentConversationId) {
            this.onMessageCallback({
              id: `msg_ws_${Date.now()}`,
              senderId: 'remote',
              senderName: 'Support',
              senderRole: 'admin',
              content: event.data,
              timestamp: new Date().toISOString(),
            });
          }
        }
      };

      this.socket.onerror = (err) => {
        console.warn('WebSocket error:', err);
        this.notifyStatus('error');
      };

      this.socket.onclose = (event) => {
        this.notifyStatus('disconnected');
        this.socket = null;

        if (!this.isIntentionallyClosed && this.reconnectAttempts < this.maxReconnectAttempts) {
          const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 10000);
          this.reconnectAttempts += 1;
          this.reconnectTimer = setTimeout(() => {
            this.initiateSocket();
          }, delay);
        }
      };
    } catch (e) {
      console.warn('Failed to establish WebSocket:', e);
      this.notifyStatus('error');
    }
  }

  public send(content: string): boolean {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(content);
      return true;
    }
    return false;
  }

  public disconnect() {
    this.isIntentionallyClosed = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onerror = null;
      this.socket.onclose = null;
      this.socket.close();
      this.socket = null;
    }
    this.currentConversationId = null;
    this.notifyStatus('disconnected');
  }

  public getStatus(): SocketStatus {
    if (!this.socket) return 'disconnected';
    switch (this.socket.readyState) {
      case WebSocket.CONNECTING:
        return 'connecting';
      case WebSocket.OPEN:
        return 'connected';
      case WebSocket.CLOSING:
      case WebSocket.CLOSED:
      default:
        return 'disconnected';
    }
  }

  private notifyStatus(status: SocketStatus) {
    if (this.onStatusCallback) {
      this.onStatusCallback(status);
    }
  }
}

export const chatSocket = new ChatSocketService();
