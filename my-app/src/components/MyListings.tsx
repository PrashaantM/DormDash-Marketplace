import { useState } from 'react';
import { Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { ImageWithFallback } from '../imgError/ImageWithFallback';

interface Listing {
  id: number;
  image: string;
  title: string;
  price: number;
  status: 'active' | 'sold';
  views: number;
  description: string;
}

const initialListings: Listing[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1722506724411-9d3ea21702c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrJTIwbGFtcCUyMG1vZGVybnxlbnwxfHx8fDE3NjI0MjcxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Modern Desk Lamp',
    price: 25,
    status: 'sold',
    views: 47,
    description: 'Adjustable desk lamp, perfect for studying',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1540961403310-79825242906e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwZnJpZGdlfGVufDF8fHx8MTc2MjQ3MjM5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Mini Fridge',
    price: 80,
    status: 'sold',
    views: 92,
    description: 'Compact mini fridge, great condition',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1608354580875-30bd4168b351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWtlcnxlbnwxfHx8fDE3NjI0Mzg3NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Coffee Maker',
    price: 35,
    status: 'active',
    views: 28,
    description: 'Single-serve coffee maker, barely used',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1610012524257-d8910048e208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMHN0dWRlbnR8ZW58MXx8fHwxNzYyNDQyOTA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Backpack',
    price: 40,
    status: 'active',
    views: 63,
    description: 'Durable backpack with laptop compartment',
  },
];

export default function MyListings() {
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingListing, setEditingListing] = useState<Listing | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const handleDelete = (id: number) => {
    setListings(listings.filter((listing) => listing.id !== id));
  };

  const handleEdit = (listing: Listing) => {
    setEditingListing(listing);
    setNewTitle(listing.title);
    setNewPrice(listing.price.toString());
    setNewDescription(listing.description);
    setShowAddDialog(true);
  };

  const handleSave = () => {
    if (editingListing) {
      setListings(
        listings.map((listing) =>
          listing.id === editingListing.id
            ? { ...listing, title: newTitle, price: Number(newPrice), description: newDescription }
            : listing
        )
      );
    }
    setShowAddDialog(false);
    setEditingListing(null);
    setNewTitle('');
    setNewPrice('');
    setNewDescription('');
  };

  const handleAddNew = () => {
    setEditingListing(null);
    setNewTitle('');
    setNewPrice('');
    setNewDescription('');
    setShowAddDialog(true);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-slate-900 mb-2">My Listings</h2>
          <p className="text-slate-600">Manage your posted items</p>
        </div>
        <Button
          onClick={handleAddNew}
          className="bg-[#0055B7] hover:bg-[#002145] text-white"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Listing
        </Button>
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <Card key={listing.id} className="overflow-hidden border-slate-200 hover:shadow-lg transition-shadow">
            <div className="aspect-square bg-slate-100 overflow-hidden">
              <ImageWithFallback
                src={listing.image}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-slate-900">{listing.title}</h4>
                <Badge
                  variant={listing.status === 'active' ? 'default' : 'secondary'}
                  className={
                    listing.status === 'active'
                      ? 'bg-green-100 text-green-700 hover:bg-green-100'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-200'
                  }
                >
                  {listing.status === 'active' ? 'Active' : 'Sold'}
                </Badge>
              </div>
              <p className="text-slate-900 mb-3">${listing.price}</p>
              <div className="flex items-center gap-1 text-sm text-slate-600 mb-4">
                <Eye className="w-4 h-4" />
                <span>{listing.views} views</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(listing)}
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                  disabled={listing.status === 'sold'}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(listing.id)}
                  className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle>
              {editingListing ? 'Edit Listing' : 'Add New Listing'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Item Title</Label>
              <Input
                id="title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g., Biology Textbook"
                className="border-slate-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="0.00"
                className="border-slate-300"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Describe your item..."
                className="border-slate-300 resize-none"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddDialog(false)}
              className="border-slate-300"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-[#0055B7] hover:bg-[#002145] text-white"
            >
              {editingListing ? 'Save Changes' : 'Add Listing'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
