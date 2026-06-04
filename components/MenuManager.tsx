"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { MenuItem } from "@/types";
import {
  UtensilsCrossed,
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon,
  X,
} from "lucide-react";

const emptyItem = {
  name: "",
  price: "",
  description: "",
  image: "",
};

export default function MenuManager({
  restaurantId,
  menuItems,
}: {
  restaurantId: string;
  menuItems: MenuItem[];
}) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyItem);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleAddItem(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error } = await supabase.from("menu_items").insert({
      restaurant_id: restaurantId,
      name: form.name,
      price: parseFloat(form.price),
      description: form.description,
      image: form.image,
    });

    if (error) {
      setError(error.message);
    } else {
      setForm(emptyItem);
      setShowForm(false);
      router.refresh();
    }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    const supabase = createClient();
    await supabase.from("menu_items").delete().eq("id", id).eq("restaurant_id", restaurantId);
    router.refresh();
    setDeletingId(null);
  }

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold text-stone-900">Menu Items</h2>
            <p className="text-xs text-stone-400">
              {menuItems.length} item{menuItems.length !== 1 ? "s" : ""} on your menu
            </p>
          </div>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add item
          </button>
        )}
      </div>

      {/* Add item form */}
      {showForm && (
        <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-stone-900 text-sm">New menu item</h3>
            <button
              onClick={() => { setShowForm(false); setForm(emptyItem); setError(""); }}
              className="text-stone-400 hover:text-stone-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <p className="text-red-600 text-xs mb-3">{error}</p>
          )}

          <form onSubmit={handleAddItem} className="space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  Item name <span className="text-red-400">*</span>
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Margherita Pizza"
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  Price <span className="text-red-400">*</span>
                </label>
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={handleChange}
                  required
                  placeholder="12.00"
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">
                Description
              </label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Tomato, mozzarella, fresh basil…"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-600 mb-1">
                Image URL
              </label>
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/pizza.jpg"
                className="w-full px-3 py-2 border border-stone-200 rounded-lg text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm bg-white"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 text-white font-semibold px-5 py-2 rounded-lg transition-colors text-sm"
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                Add to menu
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setForm(emptyItem); }}
                className="px-5 py-2 border border-stone-200 rounded-lg text-stone-600 hover:bg-stone-100 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Menu items list */}
      {menuItems.length === 0 ? (
        <div className="text-center py-10">
          <div className="w-12 h-12 bg-stone-100 rounded-xl flex items-center justify-center mx-auto mb-3">
            <UtensilsCrossed className="w-5 h-5 text-stone-400" />
          </div>
          <p className="text-stone-500 text-sm">No items yet. Add your first dish!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 border border-stone-100 rounded-xl hover:border-stone-200 transition-colors group"
            >
              {/* Image or placeholder */}
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="w-5 h-5 text-stone-300" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-stone-900 text-sm truncate">
                  {item.name}
                </p>
                {item.description && (
                  <p className="text-xs text-stone-400 truncate">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="font-bold text-brand-600 text-sm">
                  ${Number(item.price).toFixed(2)}
                </span>
                <button
                  onClick={() => handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  className="opacity-0 group-hover:opacity-100 p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  {deletingId === item.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
