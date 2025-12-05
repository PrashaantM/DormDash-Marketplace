export interface UserType {
  username: string;
  email: string;
  isVerified: boolean;
  isAdmin: boolean;
  createdAt: string;
  lastLogin?: string;
  sessionToken?: string;
}
