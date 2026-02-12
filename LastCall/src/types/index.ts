export interface Deal {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  dishName: string;
  dishImage: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  distance: number;
  expiresAt: Date;
  cuisine: string;
  isVeg: boolean;
  quantity: number;
  rating: number;
  hygieneScore: string;
  prepTime: number;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
  address: string;
  activeDeals: number;
}

export interface DashboardMetrics {
  revenueFromClearance: number;
  foodSavedKg: number;
  activeDeals: number;
  wasteReduction: number;
}

export interface ClearanceListing {
  id: string;
  dishName: string;
  quantity: number;
  discount: number;
  status: 'active' | 'sold' | 'expired';
  createdAt: Date;
  expiresAt: Date;
}

export interface AnalyticsData {
  date: string;
  revenue: number;
  foodSaved: number;
  deals: number;
}
