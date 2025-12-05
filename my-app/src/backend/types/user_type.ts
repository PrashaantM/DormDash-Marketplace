export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // in real app, hashed
  verified: boolean;
}
