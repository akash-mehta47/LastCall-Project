import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Filter, Clock, Star, Leaf, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { mockDeals } from '../utils/mockData';
import type { Deal } from '../types';

export default function DealsPage() {
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [filters, setFilters] = useState({
    maxDistance: 5,
    maxPrice: 30,
    isVeg: false,
    minTimeLeft: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDeals = mockDeals.filter((deal) => {
    if (deal.distance > filters.maxDistance) return false;
    if (deal.discountedPrice > filters.maxPrice) return false;
    if (filters.isVeg && !deal.isVeg) return false;
    if (searchQuery && !deal.dishName.toLowerCase().includes(searchQuery.toLowerCase()) && !deal.restaurantName.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Find Nearby Deals</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover discounted meals from restaurants near you
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <FilterPanel filters={filters} setFilters={setFilters} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <FakeMapUI />
          </div>

          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {filteredDeals.length} deals available
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {filteredDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} onClick={() => setSelectedDeal(deal)} />
              ))}
            </div>

            {filteredDeals.length === 0 && (
              <Card className="p-12 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  No deals match your filters. Try adjusting your search criteria.
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>

      <Modal isOpen={!!selectedDeal} onClose={() => setSelectedDeal(null)} title="Deal Details">
        {selectedDeal && <DealModal deal={selectedDeal} />}
      </Modal>
    </div>
  );
}

function FilterPanel({ filters, setFilters, searchQuery, setSearchQuery }: any) {
  return (
    <Card className="p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter size={20} className="text-primary-600" />
        <h2 className="text-xl font-bold">Filters</h2>
      </div>

      <div className="space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-medium mb-2">
            <Search size={16} />
            Search
          </label>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Restaurant or dish name..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium mb-2">
            <MapPin size={16} />
            Max Distance: {filters.maxDistance} km
          </label>
          <input
            type="range"
            min="0.5"
            max="10"
            step="0.5"
            value={filters.maxDistance}
            onChange={(e) => setFilters({ ...filters, maxDistance: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">
            Max Price: ${filters.maxPrice}
          </label>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.isVeg}
              onChange={(e) => setFilters({ ...filters, isVeg: e.target.checked })}
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
            />
            <Leaf size={16} className="text-green-600" />
            <span className="text-sm font-medium">Vegetarian Only</span>
          </label>
        </div>

        <Button
          variant="outline"
          className="w-full"
          onClick={() => setFilters({ maxDistance: 5, maxPrice: 30, isVeg: false, minTimeLeft: 0 })}
        >
          Reset Filters
        </Button>
      </div>
    </Card>
  );
}

function FakeMapUI() {
  return (
    <Card className="p-4 hidden lg:block">
      <div className="relative h-64 bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-950 dark:to-emerald-950 rounded-lg overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" strokeWidth="0.3" />
            <line x1="0" y1="75" x2="100" y2="75" stroke="currentColor" strokeWidth="0.3" />
            <line x1="25" y1="0" x2="25" y2="100" stroke="currentColor" strokeWidth="0.3" />
            <line x1="75" y1="0" x2="75" y2="100" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        </div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <MapPin size={24} className="text-white" />
          </div>
          <p className="text-center mt-2 text-sm font-medium">You</p>
        </div>

        {[
          { top: '20%', left: '30%' },
          { top: '70%', left: '60%' },
          { top: '40%', left: '75%' },
          { top: '60%', left: '20%' },
        ].map((pos, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="absolute"
            style={{ top: pos.top, left: pos.left }}
          >
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
              <MapPin size={16} className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-3">
        Mock Map View - Showing deals near you
      </p>
    </Card>
  );
}

function DealCard({ deal, onClick }: { deal: Deal; onClick: () => void }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(deal.expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${hours}h ${minutes}m`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [deal.expiresAt]);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden h-full">
        <div className="relative">
          <img src={deal.dishImage} alt={deal.dishName} className="w-full h-48 object-cover" />
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
            -{deal.discountPercentage}%
          </div>
          {deal.isVeg && (
            <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <Leaf size={12} />
              Veg
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">{deal.dishName}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{deal.restaurantName}</p>
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">{deal.cuisine}</p>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl font-bold text-primary-600">${deal.discountedPrice}</span>
            <span className="text-sm text-gray-500 line-through">${deal.originalPrice}</span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                <MapPin size={14} />
                {deal.distance} km away
              </span>
              <span className="flex items-center gap-1">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                {deal.rating}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">{deal.quantity} left</span>
              <span className="font-medium text-red-600 flex items-center gap-1">
                <Clock size={14} />
                {timeLeft}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function DealModal({ deal }: { deal: Deal }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(deal.expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${hours}h ${minutes}m left`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [deal.expiresAt]);

  return (
    <div className="space-y-6">
      <img src={deal.dishImage} alt={deal.dishName} className="w-full h-64 object-cover rounded-lg" />

      <div>
        <h2 className="text-3xl font-bold mb-2">{deal.dishName}</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">{deal.restaurantName}</p>
      </div>

      <div className="flex items-center gap-4">
        <div>
          <span className="text-4xl font-bold text-primary-600">${deal.discountedPrice}</span>
          <span className="text-xl text-gray-500 line-through ml-3">${deal.originalPrice}</span>
        </div>
        <div className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">
          Save {deal.discountPercentage}%
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <MapPin size={18} className="text-gray-500" />
          <span>{deal.distance} km away</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-gray-500" />
          <span className="text-red-600 font-medium">{timeLeft}</span>
        </div>
        <div className="flex items-center gap-2">
          <Star size={18} className="text-yellow-500 fill-yellow-500" />
          <span>{deal.rating} rating</span>
        </div>
        <div className="flex items-center gap-2">
          <Leaf size={18} className="text-green-500" />
          <span>{deal.isVeg ? 'Vegetarian' : 'Non-Veg'}</span>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 pt-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Quantity Available:</span>
          <span className="font-medium">{deal.quantity} portions</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Hygiene Score:</span>
          <span className="font-medium text-green-600">{deal.hygieneScore}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Prep Time:</span>
          <span className="font-medium">{deal.prepTime} min</span>
        </div>
      </div>

      <Button className="w-full" size="lg">
        Reserve Now
      </Button>

      <p className="text-xs text-center text-gray-500">
        This is a demo. No actual reservation will be made.
      </p>
    </div>
  );
}
