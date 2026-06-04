export interface Restaurant {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  description: string | null;
  logo: string | null;
  whatsapp: string | null;
  location: string | null;
  created_at: string;
}

export interface MenuItem {
  id: string;
  restaurant_id: string;
  name: string;
  price: number;
  description: string | null;
  image: string | null;
  created_at: string;
}
