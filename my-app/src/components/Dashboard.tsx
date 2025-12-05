import { Star, TrendingUp, Package, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageWithFallback } from "../imgError/ImageWithFallback";

// Import the Page type from App.tsx
import type { Page } from '../App';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

const recentTransactions = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1707586234446-a1338e496161?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMHN0dWR5fGVufDF8fHx8MTc2MjQwNzY0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Biology 200 Textbook',
    price: 45,
    seller: 'Emma Wilson',
    type: 'bought',
    date: '2 days ago',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1722506724411-9d3ea21702c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrJTIwbGFtcCUyMG1vZGVybnxlbnwxfHx8fDE3NjI0MjcxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Modern Desk Lamp',
    price: 25,
    seller: 'Michael Chen',
    type: 'sold',
    date: '3 days ago',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1741676516502-69250deb38ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwY2FtcHVzfGVufDF8fHx8MTc2MjQ3MjM5MXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Campus Bike',
    price: 120,
    seller: 'Sarah Johnson',
    type: 'bought',
    date: '5 days ago',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1540961403310-79825242906e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwZnJpZGdlfGVufDF8fHx8MTc2MjQ3MjM5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Mini Fridge',
    price: 80,
    seller: 'David Park',
    type: 'sold',
    date: '1 week ago',
  },
];

export default function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <div className="p-8 max-w-7xl mx-auto">

      {/* Welcome Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white">
            AS
          </div>
          <div>
            <h2 className="text-slate-900">Welcome back, Alex!</h2>
            <p className="text-slate-600">Here's what's happening with your marketplace activity</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        
        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm mb-1">Items Bought</p>
              <p className="text-slate-900">12</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <Package className="w-6 h-6 text-[#0055B7]" />
            </div>
          </div>

          <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+2 this month</span>
          </div>
        </Card>

        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm mb-1">Items Sold</p>
              <p className="text-slate-900">8</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>

          <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+3 this month</span>
          </div>
        </Card>

        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm mb-1">Rating</p>
              <div className="flex items-center gap-2">
                <p className="text-slate-900">4.8</p>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= 4
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-slate-200 text-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
              <Star className="w-6 h-6 text-amber-400" />
            </div>
          </div>

          <button
            onClick={() => onNavigate('reviews')}
            className="text-sm text-[#0055B7] hover:underline mt-3"
          >
            View all reviews
          </button>

        </Card>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-slate-900">Recent Transactions</h3>

          <Button
            variant="outline"
            onClick={() => onNavigate('listings')}
            className="border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            View All Listings
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentTransactions.map((transaction) => (
            <Card
              key={transaction.id}
              className="overflow-hidden border-slate-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-4 p-4">

                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100">
                  <ImageWithFallback
                    src={transaction.image}
                    alt={transaction.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">

                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h4 className="text-slate-900 truncate">{transaction.title}</h4>

                    <Badge
                      variant={transaction.type === 'bought' ? 'default' : 'secondary'}
                      className={
                        transaction.type === 'bought'
                          ? 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                          : 'bg-green-100 text-green-700 hover:bg-green-100'
                      }
                    >
                      {transaction.type === 'bought' ? 'Bought' : 'Sold'}
                    </Badge>
                  </div>

                  <p className="text-slate-900 mb-2">${transaction.price}</p>

                  <div className="flex items-center justify-between text-sm">
                    <p className="text-slate-600">
                      {transaction.type === 'bought' ? 'From' : 'To'}: {transaction.seller}
                    </p>
                    <p className="text-slate-500">{transaction.date}</p>
                  </div>

                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
}
