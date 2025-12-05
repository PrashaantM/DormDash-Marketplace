export interface Message {
  id: number;
  sender: 'user' | 'other';
  text: string;
  time: string;
}

export interface Chat {
  id: number;
  userName: string;
  userInitials: string;
  itemName: string;
  itemImage: string;
  lastMessage: string;
  time: string;
  unread: number;
  messages: Message[];
}
