import { useState } from 'react';
import { Star, Plus } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

interface Review {
  id: number;
  reviewerName: string;
  reviewerInitials: string;
  rating: number;
  comment: string;
  date: string;
  type: 'received' | 'given';
}

const initialReviews: Review[] = [
  {
    id: 1,
    reviewerName: 'Emma Wilson',
    reviewerInitials: 'EW',
    rating: 5,
    comment: 'Great seller! The textbook was in perfect condition and Alex was very responsive to messages. Highly recommend!',
    date: 'Nov 4, 2025',
    type: 'received',
  },
  {
    id: 2,
    reviewerName: 'Michael Chen',
    reviewerInitials: 'MC',
    rating: 5,
    comment: 'Quick and easy transaction. Item exactly as described. Would buy from again!',
    date: 'Nov 2, 2025',
    type: 'received',
  },
  {
    id: 3,
    reviewerName: 'Sarah Johnson',
    reviewerInitials: 'SJ',
    rating: 4,
    comment: 'Good experience overall. The bike was as described and Alex was flexible with meeting times.',
    date: 'Oct 30, 2025',
    type: 'given',
  },
  {
    id: 4,
    reviewerName: 'David Park',
    reviewerInitials: 'DP',
    rating: 5,
    comment: 'Very professional and friendly. Made the whole process smooth and easy. Thanks!',
    date: 'Oct 28, 2025',
    type: 'received',
  },
  {
    id: 5,
    reviewerName: 'Lisa Martinez',
    reviewerInitials: 'LM',
    rating: 4,
    comment: 'Great buyer! Showed up on time and paid exactly as agreed. Smooth transaction.',
    date: 'Oct 25, 2025',
    type: 'given',
  },
  {
    id: 6,
    reviewerName: 'James Taylor',
    reviewerInitials: 'JT',
    rating: 5,
    comment: 'Excellent communication and fast delivery. The mini fridge works perfectly!',
    date: 'Oct 22, 2025',
    type: 'received',
  },
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'received' | 'given'>('received');

  const receivedReviews = reviews.filter((r) => r.type === 'received');
  const givenReviews = reviews.filter((r) => r.type === 'given');
  const displayReviews = activeTab === 'received' ? receivedReviews : givenReviews;

  const averageRating =
    receivedReviews.length > 0
      ? (receivedReviews.reduce((sum, r) => sum + r.rating, 0) / receivedReviews.length).toFixed(1)
      : '0.0';

  const handleSubmitReview = () => {
    const newReview: Review = {
      id: reviews.length + 1,
      reviewerName: 'New User',
      reviewerInitials: 'NU',
      rating: selectedRating,
      comment: reviewComment,
      date: 'Just now',
      type: 'given',
    };
    setReviews([newReview, ...reviews]);
    setShowReviewDialog(false);
    setReviewComment('');
    setSelectedRating(5);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-slate-900 mb-2">Ratings & Reviews</h2>
        <p className="text-slate-600">Your reputation on DormDash</p>
      </div>

      {/* Rating Summary */}
      <Card className="p-6 mb-8 border-slate-200">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-slate-900 mb-2">{averageRating}</div>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-6 h-6 ${
                    star <= Math.round(Number(averageRating))
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-slate-200 text-slate-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-600">{receivedReviews.length} reviews</p>
          </div>
          <div className="flex-1">
            <p className="text-slate-900 mb-2">Rating Breakdown</p>
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = receivedReviews.filter((r) => r.rating === rating).length;
              const percentage = receivedReviews.length > 0 ? (count / receivedReviews.length) * 100 : 0;
              return (
                <div key={rating} className="flex items-center gap-3 mb-2">
                  <span className="text-sm text-slate-600 w-8">{rating}★</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-600 w-8">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Tabs and Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          <Button
            variant={activeTab === 'received' ? 'default' : 'outline'}
            onClick={() => setActiveTab('received')}
            className={
              activeTab === 'received'
                ? 'bg-[#0055B7] hover:bg-[#002145] text-white'
                : 'border-slate-300 text-slate-700 hover:bg-slate-50'
            }
          >
            Received ({receivedReviews.length})
          </Button>
          <Button
            variant={activeTab === 'given' ? 'default' : 'outline'}
            onClick={() => setActiveTab('given')}
            className={
              activeTab === 'given'
                ? 'bg-[#0055B7] hover:bg-[#002145] text-white'
                : 'border-slate-300 text-slate-700 hover:bg-slate-50'
            }
          >
            Given ({givenReviews.length})
          </Button>
        </div>
        <Button
          onClick={() => setShowReviewDialog(true)}
          className="bg-[#0055B7] hover:bg-[#002145] text-white"
        >
          <Plus className="w-5 h-5 mr-2" />
          Leave a Review
        </Button>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {displayReviews.map((review) => (
          <Card key={review.id} className="p-6 border-slate-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white flex-shrink-0">
                {review.reviewerInitials}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-slate-900">{review.reviewerName}</p>
                    <p className="text-sm text-slate-500">{review.date}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-slate-200 text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-slate-700">{review.comment}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Leave Review Dialog */}
      <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle>Leave a Review</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= selectedRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-slate-200 text-slate-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="comment">Your Review</Label>
              <Textarea
                id="comment"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience with this buyer/seller..."
                className="border-slate-300 resize-none"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowReviewDialog(false)}
              className="border-slate-300"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmitReview}
              className="bg-[#0055B7] hover:bg-[#002145] text-white"
            >
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
