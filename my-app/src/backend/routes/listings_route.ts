import express from 'express';
import { Listing } from './listings_type';
import listingsData from './listings_data.json';

const router = express.Router();

router.get('/', (req, res) => {
  const data: Listing[] = listingsData.data.map(listing => ({
    ...listing,
    status: listing.status === 'active' ? 'active' : 'sold'
  }));
  res.json({ data });
});

export default router;
