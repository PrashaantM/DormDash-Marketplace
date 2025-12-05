import { useState, useEffect } from 'react';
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

export default function Messaging() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/messages')
      .then(res => res.json())
      .then(data => {
        // Cast sender to 'user' | 'other' for each message
        const formattedChats: Chat[] = data.data.map((chat: any) => ({
          ...chat,
          messages: chat.messages.map((msg: any) => ({
            ...msg,
            sender: msg.sender === 'user' ? 'user' : 'other',
          })),
        }));
        setChats(formattedChats);
        setSelectedChat(formattedChats[0] || null);
      });
  }, []);

  const handleSendMessage = () => {
    if (messageText.trim() && selectedChat) {
      const updatedChat: Chat = {
        ...selectedChat,
        messages: [
          ...selectedChat.messages,
          {
            id: selectedChat.messages.length + 1,
            sender: 'user',
            text: messageText,
            time: 'Now',
          },
        ],
      };
      setSelectedChat(updatedChat);
      setChats(chats.map(c => (c.id === updatedChat.id ? updatedChat : c)));
      setMessageText('');
    }
  };

  if (!selectedChat) return <div>Loading...</div>;

  return (
    <div className="h-full flex bg-white">
      {/* Left Panel */}
      <div className="w-96 border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input placeholder="Search messages..." className="pl-9 border-slate-300" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map(chat => (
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

      {/* Right Panel */}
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

        {/* Item Info */}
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
          {selectedChat.messages.map(message => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                  message.sender === 'user' ? 'bg-[#0055B7] text-white' : 'bg-slate-100 text-slate-900'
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

        {/* Input */}
        <div className="p-4 border-t border-slate-200 bg-white flex gap-2">
          <Input
            value={messageText}
            onChange={e => setMessageText(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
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
  );
}