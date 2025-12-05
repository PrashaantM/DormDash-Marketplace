import { useEffect, useState } from "react";
import { Star, Plus } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import type { Review } from "../backend/types/review_type";

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<{ averageRating: number; totalReceived: number; totalGiven: number } | null>(null);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [selectedRating, setSelectedRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [activeTab, setActiveTab] = useState<"received" | "given">("received");

  useEffect(() => {
    fetch("http://localhost:4000/api/reviews/all")
      .then(r => r.json())
      .then(data => setReviews(data.data));

    fetch("http://localhost:4000/api/reviews/stats")
      .then(r => r.json())
      .then(data => setStats(data.data));
  }, []);

  const receivedReviews = reviews.filter(r => r.type === "received");
  const givenReviews = reviews.filter(r => r.type === "given");
  const displayReviews = activeTab === "received" ? receivedReviews : givenReviews;

  const handleSubmitReview = () => {
    const newReview: Review = {
      id: reviews.length + 1,
      reviewerName: "New User",
      reviewerInitials: "NU",
      rating: selectedRating,
      comment: reviewComment,
      date: "Just now",
      type: "given",
    };
    setReviews([newReview, ...reviews]);
    setShowReviewDialog(false);
    setReviewComment("");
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
            <div className="text-slate-900 mb-2">{stats?.averageRating ?? 0}</div>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  className={`w-6 h-6 ${
                    star <= Math.round(stats?.averageRating ?? 0)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-slate-200 text-slate-200"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-slate-600">{stats?.totalReceived ?? 0} reviews</p>
          </div>
        </div>
      </Card>

      {/* Tabs and Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          <Button
            variant={activeTab === "received" ? "default" : "outline"}
            onClick={() => setActiveTab("received")}
          >
            Received ({receivedReviews.length})
          </Button>
          <Button
            variant={activeTab === "given" ? "default" : "outline"}
            onClick={() => setActiveTab("given")}
          >
            Given ({givenReviews.length})
          </Button>
        </div>
        <Button onClick={() => setShowReviewDialog(true)}>
          <Plus className="w-5 h-5 mr-2" />
          Leave a Review
        </Button>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {displayReviews.map(review => (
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
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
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
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} onClick={() => setSelectedRating(star)}>
                    <Star
                      className={`w-8 h-8 ${
                        star <= selectedRating
                          ? "fill-amber-400 text-amber-400"
                          : "fill-slate-200 text-slate-200"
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
                onChange={e => setReviewComment(e.target.value)}
                placeholder="Share your experience with this buyer/seller..."
                className="border-slate-300 resize-none"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReviewDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmitReview} className="bg-[#0055B7] hover:bg-[#002145] text-white">
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
