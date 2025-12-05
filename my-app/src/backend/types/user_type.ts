export interface UserType {
  username: string;
  email: string;

  // Auth fields
  isVerified: boolean;
  verificationToken: string;

  // Admin flag
  isAdmin: boolean;

  // Metadata
  createdAt: string;
  lastLogin?: string;

  // Session handling
  sessionToken?: string;
}
