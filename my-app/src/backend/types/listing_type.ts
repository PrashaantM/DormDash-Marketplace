export interface Listing {
  id: number;
  image: string;
  title: string;
  price: number;
  status: 'active' | 'sold';
  views: number;
  description: string;
}
