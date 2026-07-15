export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating?: number;
  isSignature?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  image: string;
}

export interface Branch {
  name: string;
  location: string;
  address: string;
  phone: string;
  hours: string;
  mapEmbedUrl: string;
  directionUrl: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  branch: "Kundapura" | "Hemmady" | "Both";
}

export interface MenuCategory {
  id: string;
  name: string;
  iconName: string;
}
