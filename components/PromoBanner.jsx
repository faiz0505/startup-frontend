import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "./ui/button";

export default function PromoBanner() {
  const isSignedIn = false;
  let role = "customer";
  // Unauthenticated
  if (!isSignedIn) {
    return (
      <section className="max-w-7xl mx-auto p-4 my-8">
        <div className="md:bg-gradient-to-r bg-gradient-to-b from-secondary to-pr rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Discover Local Shops & Products
              </h2>

              <p className="text-lg opacity-90 mb-6 max-w-md">
                Connect with local businesses in your area. Shop online or visit
                in-store for the best local shopping experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/sign-up" variant="secondary" size="lg">
                  Sign Up Now
                </Button>
                <Button href="/shops" variant="ghost" size="lg">
                  Start Shopping
                </Button>
              </div>
            </div>

            <div className="relative h-64 lg:h-full">
              <Image
                src="/assets/promo-banner-img.png"
                alt="LocShop - Discover Local Shops & Products"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Authenticated - Seller
  if (role === "seller") {
    return (
      <section className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Grow Your Business with <br /> LocMart 🚀
              </h2>

              <p className="text-lg opacity-90 mb-6 max-w-md">
                Manage your shop, showcase products, and reach new local
                customers every day.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/dashboard" variant="secondary" size="lg">
                  Go to Dashboard
                </Button>
                <Button href="/shops/my-shop" variant="ghost" size="lg">
                  View My Shop
                </Button>
              </div>
            </div>

            <div className="relative h-64 lg:h-full">
              <Image
                src="/assets/promo-banner-img.png"
                alt="LocShop Seller"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Authenticated - Customer
  if (role === "customer") {
    return (
      <section className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Welcome Back! 🛍️
              </h2>

              <p className="text-lg opacity-90 mb-6 max-w-md">
                Explore shops near you, discover amazing local products, and
                enjoy the best deals.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/shops" variant="secondary" size="lg">
                  Browse Shops
                </Button>
                <Button
                  href="/orders"
                  variant="ghost"
                  size="lg"
                  className="text-white border-white hover:bg-white/10"
                >
                  My Orders
                </Button>
              </div>
            </div>

            <div className="relative h-64 lg:h-full">
              <Image
                src="/assets/promo-banner-img.png"
                alt="LocShop Customer"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
