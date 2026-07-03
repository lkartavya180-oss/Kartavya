export interface MenuItem {
  id: string;
  name: string;
  nativeName?: string;
  category: string;
  price: number;
  description: string;
  isBestSeller?: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  hindiName?: string;
  iconName: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  reviewText: string;
  rating: number;
  date: string;
}

export interface CustomBooking {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  eventType: 'Birthday' | 'Kitty Party' | 'Family Dinner' | 'Other';
  notes?: string;
}
