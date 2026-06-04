import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowRight, Store, UtensilsCrossed, Globe } from "lucide-react";
import type { Restaurant } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: restaurant } = await supabase
    .from("restaurants")
    .select("*")
    .eq("user_id", user!.id)
    .single();

  const { count: menuCount } = restaurant
    ? await supabase
        .from("menu_items")
        .select("*", { count: "exact", head: true })
        .eq("restaurant_id", restaurant.id)
    : { count: 0 };

  const r = restaurant as Restaurant | null;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-stone-900">
          Dashboard
        </h1>
        <p className="text-stone-500 mt-1">Welcome back! Here&apos;s your overview.</p>
      </div>

      {!r ? (
        <div className="bg-white border-2 border-dashed border-stone-200 rounded-2xl p-12 text-center">
          <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Store className="w-7 h-7 text-brand-500" />
          </div>
          <h2 className="font-display text-xl font-bold text-stone-900 mb-2">
            Create your restaurant
          </h2>
          <p className="text-stone-500 text-sm mb-6 max-w-sm mx-auto">
            Set up your restaurant profile and start adding menu items. Your
            public page will be live instantly.
          </p>
          <Link
            href="/dashboard/restaurant"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Get started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                label: "Restaurant",
                value: r.name,
                icon: Store,
                color: "bg-brand-50 text-brand-600",
              },
              {
                label: "Menu Items",
                value: String(menuCount ?? 0),
                icon: UtensilsCrossed,
                color: "bg-blue-50 text-blue-600",
              },
              {
                label: "Status",
                value: "Live",
                icon: Globe,
                color: "bg-green-50 text-green-600",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-stone-200 rounded-xl p-5"
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}
                >
                  <stat.icon className="w-4 h-4" />
                </div>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="font-semibold text-stone-900 mt-0.5 truncate">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/dashboard/restaurant"
              className="bg-white border border-stone-200 hover:border-brand-300 rounded-xl p-5 flex items-center gap-4 transition-colors group"
            >
              <div className="w-10 h-10 bg-stone-100 group-hover:bg-brand-50 rounded-lg flex items-center justify-center transition-colors">
                <Store className="w-5 h-5 text-stone-600 group-hover:text-brand-600" />
              </div>
              <div>
                <p className="font-semibold text-stone-900 text-sm">
                  Edit restaurant
                </p>
                <p className="text-xs text-stone-400">
                  Update details & menu items
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-brand-400 ml-auto transition-colors" />
            </Link>

            <Link
              href={`/restaurant/${r.slug}`}
              target="_blank"
              className="bg-white border border-stone-200 hover:border-green-300 rounded-xl p-5 flex items-center gap-4 transition-colors group"
            >
              <div className="w-10 h-10 bg-stone-100 group-hover:bg-green-50 rounded-lg flex items-center justify-center transition-colors">
                <Globe className="w-5 h-5 text-stone-600 group-hover:text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-stone-900 text-sm">
                  View public page
                </p>
                <p className="text-xs text-stone-400 truncate">
                  /restaurant/{r.slug}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-green-400 ml-auto transition-colors" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
