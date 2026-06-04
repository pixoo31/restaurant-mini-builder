import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Restaurant, MenuItem } from "@/types";
import {
  MapPin,
  MessageCircle,
  ChefHat,
  Image as ImageIcon,
} from "lucide-react";
import { LogoImage, MenuItemImage } from "./ImageWithFallback";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("restaurants")
    .select("name, description")
    .eq("slug", slug)
    .single();

  if (!data) return { title: "Restaurant not found" };
  return {
    title: `${data.name} — Menu`,
    description: data.description ?? `See the menu for ${data.name}`,
  };
}

export default async function RestaurantPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!restaurant && slug !== "demo") notFound();

  const demoRestaurant: Restaurant = {
    id: "demo",
    user_id: "demo",
    name: "La Bella Italia",
    slug: "demo",
    description:
      "Authentic Italian cuisine crafted with love. Fresh ingredients, traditional recipes, and a warm atmosphere.",
    logo: "",
    whatsapp: "+1234567890",
    location: "Via Roma 14, Milan, Italy",
    created_at: new Date().toISOString(),
  };

  const demoMenu: MenuItem[] = [
    {
      id: "1",
      restaurant_id: "demo",
      name: "Margherita Pizza",
      price: 12,
      description: "San Marzano tomatoes, fresh mozzarella, basil, olive oil",
      image: "",
      created_at: new Date().toISOString(),
    },
    {
      id: "2",
      restaurant_id: "demo",
      name: "Spaghetti Carbonara",
      price: 15,
      description: "Guanciale, pecorino romano, eggs, black pepper",
      image: "",
      created_at: new Date().toISOString(),
    },
    {
      id: "3",
      restaurant_id: "demo",
      name: "Tiramisu",
      price: 7,
      description: "Mascarpone, espresso-soaked ladyfingers, cocoa powder",
      image: "",
      created_at: new Date().toISOString(),
    },
    {
      id: "4",
      restaurant_id: "demo",
      name: "Bruschetta al Pomodoro",
      price: 8,
      description: "Toasted bread, fresh tomatoes, garlic, basil, EVOO",
      image: "",
      created_at: new Date().toISOString(),
    },
  ];

  const r: Restaurant = restaurant ?? demoRestaurant;

  const { data: menuData } = restaurant
    ? await supabase
        .from("menu_items")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .order("created_at", { ascending: true })
    : { data: null };

  const menu: MenuItem[] = menuData ?? (slug === "demo" ? demoMenu : []);

  const whatsappLink = r.whatsapp
    ? `https://wa.me/${r.whatsapp.replace(/\D/g, "")}?text=Hi! I'd like to place an order from ${encodeURIComponent(r.name)}`
    : null;

  const mapsLink = r.location
    ? `https://www.google.com/maps/search/${encodeURIComponent(r.location)}`
    : null;

  const initials = r.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white border-b border-stone-100">
        <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
          <div className="flex items-start gap-5">
            {/* Logo */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-brand-100 flex-shrink-0 flex items-center justify-center">
              {r.logo ? (
                <LogoImage src={r.logo} alt={r.name} initials={initials} />
              ) : (
                <span className="font-display font-bold text-xl sm:text-2xl text-brand-600">
                  {initials}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
                {r.name}
              </h1>
              {r.description && (
                <p className="text-stone-500 text-sm mt-1.5 leading-relaxed">
                  {r.description}
                </p>
              )}
              {r.location && (
                <a
                  href={mapsLink ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-brand-600 mt-2 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {r.location}
                </a>
              )}
            </div>
          </div>

          {/* CTA */}
          {whatsappLink && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 px-6 rounded-xl transition-all hover:shadow-lg hover:shadow-green-500/25 hover:-translate-y-0.5 text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </a>
          )}
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="font-display text-xl font-bold text-stone-900 mb-5">
          Our Menu
        </h2>

        {menu.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
            <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <ChefHat className="w-6 h-6 text-stone-300" />
            </div>
            <p className="text-stone-400">Menu coming soon!</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {menu.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-stone-100 rounded-2xl overflow-hidden flex items-center gap-4 p-4 hover:border-stone-200 hover:shadow-md hover:shadow-stone-100 transition-all"
              >
                {/* Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                  {item.image ? (
                    <MenuItemImage src={item.image} alt={item.name} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-6 h-6 text-stone-300" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-stone-900">{item.name}</h3>
                  {item.description && (
                    <p className="text-sm text-stone-400 mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* Price */}
                <div className="flex-shrink-0">
                  <span className="font-bold text-brand-600 text-lg">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sticky WhatsApp on mobile */}
        {whatsappLink && menu.length > 3 && (
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-stone-50 to-transparent sm:hidden">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl text-base shadow-lg shadow-green-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              Order on WhatsApp
            </a>
          </div>
        )}

        {/* Footer brand */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-stone-300 hover:text-stone-500 transition-colors"
          >
            <div className="w-4 h-4 bg-stone-300 rounded flex items-center justify-center">
              <ChefHat className="w-2.5 h-2.5 text-white" />
            </div>
            Powered by MenuDrop
          </a>
        </div>
      </div>
    </div>
  );
}