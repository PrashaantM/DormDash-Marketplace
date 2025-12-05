import type { Chat } from '../types/message_type';

export const chats: Chat[] = [
  {
    id: 1,
    userName: 'Emma Wilson',
    userInitials: 'EW',
    itemName: 'Biology 200 Textbook',
    itemImage: 'https://images.unsplash.com/photo-1707586234446-a1338e496161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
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
    itemImage: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
    lastMessage: 'Does it come with filters?',
    time: '1h ago',
    unread: 1,
    messages: [
      { id: 1, sender: 'other', text: 'Hi, interested in the coffee maker!', time: '9:15 AM' },
      { id: 2, sender: 'user', text: "Sure! It's in great condition.", time: '9:18 AM' },
      { id: 3, sender: 'other', text: 'Does it come with filters?', time: '9:20 AM' },
    ],
  },
  // Add more chats as needed
];
