import Link from "next/link";
import {
  UtensilsCrossed,
  Smartphone,
  Globe,
  MessageCircle,
  Zap,
  Star,
  Check,
  ArrowRight,
  ChefHat,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-50/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <ChefHat className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-stone-900">
                MenuDrop
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors px-3 py-2"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="text-sm font-semibold bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Get started free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" />
            No coding. No designers. Just your menu.
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-stone-900 leading-tight mb-6 text-balance">
            Your restaurant website,{" "}
            <span className="text-brand-500 italic">live in 5 minutes</span>
          </h1>

          <p className="text-lg sm:text-xl text-stone-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Build a beautiful online menu, share it with customers via WhatsApp,
            and start taking orders — all without touching a single line of code.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all hover:shadow-lg hover:shadow-brand-500/25 hover:-translate-y-0.5"
            >
              Create your menu free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/restaurant/demo"
              className="inline-flex items-center justify-center gap-2 bg-white border border-stone-200 hover:border-stone-300 text-stone-700 font-semibold px-8 py-4 rounded-xl text-base transition-all hover:shadow-md"
            >
              See a demo
            </Link>
          </div>

          <p className="text-xs text-stone-400 mt-4">
            Free forever · No credit card required
          </p>
        </div>

        {/* Hero mockup */}
        <div className="max-w-3xl mx-auto mt-16">
          <div className="bg-white rounded-2xl shadow-2xl shadow-stone-200 border border-stone-100 overflow-hidden">
            <div className="bg-stone-100 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 bg-white rounded-md px-3 py-1 text-xs text-stone-400 text-center">
                menudrop.app/restaurant/la-bella-italia
              </div>
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-brand-100 rounded-xl flex items-center justify-center text-3xl">
                  🍕
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-stone-900">
                    La Bella Italia
                  </h3>
                  <p className="text-stone-500 text-sm">
                    Authentic Italian cuisine · Via Roma 14
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { name: "Margherita", price: "12.00", emoji: "🍕" },
                  { name: "Carbonara", price: "15.00", emoji: "🍝" },
                  { name: "Tiramisu", price: "7.00", emoji: "🍮" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="bg-stone-50 rounded-xl p-4 border border-stone-100"
                  >
                    <div className="text-2xl mb-2">{item.emoji}</div>
                    <div className="font-semibold text-sm text-stone-900">
                      {item.name}
                    </div>
                    <div className="text-brand-600 font-bold text-sm">
                      ${item.price}
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl text-sm flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-stone-900 mb-4">
              Everything you need, nothing you don&apos;t
            </h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              Built specifically for restaurant owners who want results, not
              complexity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: "5-minute setup",
                desc: "Add your restaurant details, upload your menu, and go live. Seriously, that fast.",
                color: "bg-yellow-50 text-yellow-600",
              },
              {
                icon: <Smartphone className="w-6 h-6" />,
                title: "Mobile-first design",
                desc: "Your customers browse on phones. Your menu looks stunning on every screen size.",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: <MessageCircle className="w-6 h-6" />,
                title: "WhatsApp ordering",
                desc: "One tap connects customers directly to your WhatsApp to place orders instantly.",
                color: "bg-green-50 text-green-600",
              },
              {
                icon: <Globe className="w-6 h-6" />,
                title: "Your own URL",
                desc: "Get a shareable link like /restaurant/your-name to use on Instagram, Google, everywhere.",
                color: "bg-purple-50 text-purple-600",
              },
              {
                icon: <UtensilsCrossed className="w-6 h-6" />,
                title: "Menu management",
                desc: "Add items, set prices, write descriptions. Update anytime — changes are instant.",
                color: "bg-brand-50 text-brand-600",
              },
              {
                icon: <Star className="w-6 h-6" />,
                title: "Professional look",
                desc: "Designed to make your food look amazing. First impressions convert browsers to buyers.",
                color: "bg-pink-50 text-pink-600",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="group p-6 rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-lg hover:shadow-stone-100 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}
                >
                  {f.icon}
                </div>
                <h3 className="font-semibold text-lg text-stone-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-stone-900 mb-4">
              Simple, honest pricing
            </h2>
            <p className="text-stone-500 text-lg">
              Start free. Upgrade when you&apos;re ready.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Free */}
            <div className="bg-white border border-stone-200 rounded-2xl p-8">
              <div className="mb-6">
                <span className="text-sm font-semibold text-stone-500 uppercase tracking-wider">
                  Free
                </span>
                <div className="mt-2 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold text-stone-900">
                    $0
                  </span>
                  <span className="text-stone-400 mb-1">/month</span>
                </div>
                <p className="text-stone-500 text-sm mt-2">
                  Perfect to get started
                </p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "1 restaurant page",
                  "Up to 20 menu items",
                  "WhatsApp button",
                  "Mobile-friendly design",
                  "Custom URL slug",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-stone-600">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className="block text-center w-full border border-stone-200 hover:border-stone-300 text-stone-700 font-semibold py-3 rounded-xl transition-colors"
              >
                Get started free
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="bg-brand-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  COMING SOON
                </span>
              </div>
              <div className="mb-6">
                <span className="text-sm font-semibold text-stone-400 uppercase tracking-wider">
                  Pro
                </span>
                <div className="mt-2 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold text-white">
                    $9
                  </span>
                  <span className="text-stone-400 mb-1">/month</span>
                </div>
                <p className="text-stone-400 text-sm mt-2">For growing restaurants</p>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Everything in Free",
                  "Unlimited menu items",
                  "Custom domain support",
                  "Analytics dashboard",
                  "Multiple restaurants",
                  "Priority support",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-brand-400 flex-shrink-0" />
                    <span className="text-stone-300">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                disabled
                className="block w-full bg-stone-700 text-stone-400 font-semibold py-3 rounded-xl cursor-not-allowed"
              >
                Notify me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-500">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Ready to go live today?
          </h2>
          <p className="text-brand-100 text-lg mb-8">
            Join hundreds of restaurants already using MenuDrop to share their
            menu and grow orders.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-white text-brand-600 font-bold px-8 py-4 rounded-xl text-base hover:bg-brand-50 transition-colors"
          >
            Create your free menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 border-t border-stone-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
              <ChefHat className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-stone-900">
              MenuDrop
            </span>
          </div>
          <p className="text-stone-400 text-sm">
            © {new Date().getFullYear()} MenuDrop. Built with ❤️ for restaurant owners.
          </p>
        </div>
      </footer>
    </div>
  );
}
