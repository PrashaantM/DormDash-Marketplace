export interface Transaction {
  id: number;
  image: string;
  title: string;
  price: number;
  seller: string;
  type: 'bought' | 'sold';
  date: string;
}
