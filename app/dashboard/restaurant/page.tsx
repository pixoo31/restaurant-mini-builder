import { createClient } from "@/lib/supabase/server";
import RestaurantForm from "@/components/RestaurantForm";
import MenuManager from "@/components/MenuManager";
import type { Restaurant, MenuItem } from "@/types";

export default async function RestaurantDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("*")
    .eq("user_id", user!.id)
    .single();

  const { data: menuItems } = restaurant
    ? await supabase
        .from("menu_items")
        .select("*")
        .eq("restaurant_id", restaurant.id)
        .order("created_at", { ascending: true })
    : { data: [] };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900">
          My Restaurant
        </h1>
        <p className="text-stone-500 mt-1">
          {restaurant
            ? "Manage your restaurant details and menu."
            : "Set up your restaurant to get started."}
        </p>
      </div>

      <div className="space-y-8">
        <RestaurantForm
          restaurant={restaurant as Restaurant | null}
          userId={user!.id}
        />

        {restaurant && (
          <MenuManager
            restaurantId={restaurant.id}
            menuItems={(menuItems as MenuItem[]) ?? []}
          />
        )}
      </div>
    </div>
  );
}
