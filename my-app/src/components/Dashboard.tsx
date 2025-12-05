import { Star, TrendingUp, Package, DollarSign } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../imgError/ImageWithFallback';


// Import the Page type from App.tsx
import type { Page } from '../App';
import { useEffect, useState } from 'react';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:4000/api/dashboard/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data.data));

    fetch("http://localhost:4000/api/dashboard/stats")
      .then(res => res.json())
      .then(data => setStats(data.data));
  }, []);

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
              <p className="text-slate-900">{stats?.bought ?? 0}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <Package className="w-6 h-6 text-[#0055B7]" />
            </div>
          </div>

          <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+{stats?.boughtThisMonth ?? 0} this month</span>
          </div>
        </Card>

        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm mb-1">Items Sold</p>
              <p className="text-slate-900">{stats?.sold ?? 0}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>

          <div className="flex items-center gap-1 mt-3 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+{stats?.soldThisMonth ?? 0} this month</span>
          </div>
        </Card>

        <Card className="p-6 border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-600 text-sm mb-1">Rating</p>
              <div className="flex items-center gap-2">
                <p className="text-slate-900">{stats?.rating ?? 0}</p>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(star => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(stats?.rating ?? 0)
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
          {transactions.map((transaction: any) => (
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
