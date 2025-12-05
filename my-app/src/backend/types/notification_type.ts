export interface NotificationType {
  id: number;
  type: 'message' | 'sale' | 'purchase' | 'review' | 'system';
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  userName?: string;
  userInitials?: string;
}
