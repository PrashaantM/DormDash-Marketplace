import { useState } from 'react';
import { Send, Search } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../imgError/ImageWithFallback';

interface Message {
  id: number;
  sender: 'user' | 'other';
  text: string;
  time: string;
}

interface Chat {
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

const chats: Chat[] = [
  {
    id: 1,
    userName: 'Emma Wilson',
    userInitials: 'EW',
    itemName: 'Biology 200 Textbook',
    itemImage: 'https://images.unsplash.com/photo-1707586234446-a1338e496161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMHN0dWR5fGVufDF8fHx8MTc2MjQwNzY0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'Great! Can we meet at the library?',
    time: '2m ago',
    unread: 2,
    messages: [
      { id: 1, sender: 'user', text: 'Hi! Is the textbook still available?', time: '10:23 AM' },
      { id: 2, sender: 'other', text: 'Yes it is! Are you interested?', time: '10:25 AM' },
      { id: 3, sender: 'user', text: "Yes, I'd like to buy it. When can we meet?", time: '10:27 AM' },
      { id: 4, sender: 'other', text: 'Great! Can we meet at the library?', time: '10:30 AM' },
    ],
  },
  {
    id: 2,
    userName: 'Michael Chen',
    userInitials: 'MC',
    itemName: 'Coffee Maker',
    itemImage: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWtlcnxlbnwxfHx8fDE3NjI0Mzg3NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'Does it come with filters?',
    time: '1h ago',
    unread: 1,
    messages: [
      { id: 1, sender: 'other', text: 'Hi, interested in the coffee maker!', time: '9:15 AM' },
      { id: 2, sender: 'user', text: "Sure! It's in great condition.", time: '9:18 AM' },
      { id: 3, sender: 'other', text: 'Does it come with filters?', time: '9:20 AM' },
    ],
  },
  {
    id: 3,
    userName: 'Sarah Johnson',
    userInitials: 'SJ',
    itemName: 'Campus Bike',
    itemImage: 'https://images.unsplash.com/photo-1741676516502-69250deb38ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwY2FtcHVzfGVufDF8fHx8MTc2MjQ3MjM5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'Thanks for the quick delivery!',
    time: '2d ago',
    unread: 0,
    messages: [
      { id: 1, sender: 'other', text: 'Hey! Is the bike still available?', time: 'Mon 3:20 PM' },
      { id: 2, sender: 'user', text: "Yes! It's yours if you want it.", time: 'Mon 3:25 PM' },
      { id: 3, sender: 'other', text: 'Perfect! Can I pick it up today?', time: 'Mon 3:30 PM' },
      { id: 4, sender: 'user', text: 'Sure, meet me at the quad at 5?', time: 'Mon 3:32 PM' },
      { id: 5, sender: 'other', text: 'Thanks for the quick delivery!', time: 'Mon 5:15 PM' },
    ],
  },
  {
    id: 4,
    userName: 'David Park',
    userInitials: 'DP',
    itemName: 'Backpack',
    itemImage: 'https://images.unsplash.com/photo-1610012524257-d8910048e208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMHN0dWRlbnR8ZW58MXx8fHwxNzYyNDQyOTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lastMessage: 'What condition is it in?',
    time: '3d ago',
    unread: 0,
    messages: [
      { id: 1, sender: 'other', text: "I'm looking for a good backpack!", time: 'Sun 11:00 AM' },
      { id: 2, sender: 'user', text: 'This one has a laptop compartment', time: 'Sun 11:15 AM' },
      { id: 3, sender: 'other', text: 'What condition is it in?', time: 'Sun 11:20 AM' },
    ],
  },
];

export default function Messaging() {
  const [selectedChat, setSelectedChat] = useState<Chat>(chats[0]);
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // In a real app, this would send the message
      setMessageText('');
    }
  };

  return (
    <div className="h-full flex bg-white">
      {/* Left Panel - Chat List */}
      <div className="w-96 border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search messages..."
              className="pl-9 border-slate-300"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat)}
              className={`w-full p-4 flex gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 ${
                selectedChat.id === chat.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white flex-shrink-0">
                {chat.userInitials}
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-slate-900 truncate">{chat.userName}</p>
                  <span className="text-xs text-slate-500 ml-2">{chat.time}</span>
                </div>
                <p className="text-sm text-slate-600 truncate mb-1">Re: {chat.itemName}</p>
                <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <Badge className="bg-[#0055B7] text-white hover:bg-[#0055B7] flex-shrink-0">
                  {chat.unread}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel - Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white">
              {selectedChat.userInitials}
            </div>
            <div className="flex-1">
              <p className="text-slate-900">{selectedChat.userName}</p>
              <p className="text-sm text-slate-600">Active now</p>
            </div>
          </div>
        </div>

        {/* Item Info Bar */}
        <Card className="mx-4 mt-4 p-3 flex items-center gap-3 border-slate-200 bg-slate-50">
          <div className="w-12 h-12 rounded overflow-hidden bg-slate-200 flex-shrink-0">
            <ImageWithFallback
              src={selectedChat.itemImage}
              alt={selectedChat.itemName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-slate-600">Discussing:</p>
            <p className="text-slate-900 truncate">{selectedChat.itemName}</p>
          </div>
        </Card>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {selectedChat.messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                  message.sender === 'user'
                    ? 'bg-[#0055B7] text-white'
                    : 'bg-slate-100 text-slate-900'
                }`}
              >
                <p>{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-slate-200 bg-white">
          <div className="flex gap-2">
            <Input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 border-slate-300"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-[#0055B7] hover:bg-[#002145] text-white"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
