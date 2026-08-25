export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'admin';
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  messages: Message[];
  updatedAt: string;
  unreadByAdmin: number;
  unreadByCustomer: number;
}
