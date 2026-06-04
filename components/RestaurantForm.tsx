"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { generateSlug } from "@/lib/utils";
import type { Restaurant } from "@/types";
import {
  Store,
  Save,
  Loader2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function RestaurantForm({
  restaurant,
  userId,
}: {
  restaurant: Restaurant | null;
  userId: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: restaurant?.name ?? "",
    description: restaurant?.description ?? "",
    logo: restaurant?.logo ?? "",
    whatsapp: restaurant?.whatsapp ?? "",
    location: restaurant?.location ?? "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const supabase = createClient();
    const slug = restaurant?.slug ?? generateSlug(form.name);

    if (restaurant) {
      const { error } = await supabase
        .from("restaurants")
        .update({
          name: form.name,
          description: form.description,
          logo: form.logo,
          whatsapp: form.whatsapp,
          location: form.location,
        })
        .eq("id", restaurant.id)
        .eq("user_id", userId);

      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        router.refresh();
      }
    } else {
      const { error } = await supabase.from("restaurants").insert({
        user_id: userId,
        name: form.name,
        slug,
        description: form.description,
        logo: form.logo,
        whatsapp: form.whatsapp,
        location: form.location,
      });

      if (error) {
        setError(
          error.code === "23505"
            ? "A restaurant with this name already exists. Try a different name."
            : error.message
        );
      } else {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
        router.refresh();
      }
    }

    setLoading(false);
  }

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center">
          <Store className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h2 className="font-semibold text-stone-900">Restaurant Details</h2>
          <p className="text-xs text-stone-400">
            This info appears on your public page
          </p>
        </div>
        {restaurant && (
          <a
            href={`/restaurant/${restaurant.slug}`}
            target="_blank"
            className="ml-auto flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:text-brand-700"
          >
            View page
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg mb-5">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-5">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          Restaurant saved successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">
              Restaurant name <span className="text-red-400">*</span>
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="La Bella Italia"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm"
            />
            {!restaurant && form.name && (
              <p className="text-xs text-stone-400 mt-1">
                URL: /restaurant/{generateSlug(form.name)}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">
              WhatsApp number
            </label>
            <input
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              placeholder="+1234567890"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1.5">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Authentic Italian cuisine in the heart of the city…"
            className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm resize-none"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">
              Logo URL
            </label>
            <input
              name="logo"
              value={form.logo}
              onChange={handleChange}
              placeholder="https://example.com/logo.png"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1.5">
              Location / Address
            </label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Via Roma 14, Milan"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition text-sm"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-brand-500 hover:bg-brand-600 disabled:bg-brand-300 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {restaurant ? "Save changes" : "Create restaurant"}
          </button>
        </div>
      </form>
    </div>
  );
}
