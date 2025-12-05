export interface Review {
  id: number;
  reviewerName: string;
  reviewerInitials: string;
  rating: number;
  comment: string;
  date: string;
  type: 'received' | 'given';
}
