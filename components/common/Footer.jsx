import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-white text-2xl font-bold">LocMart</h3>
          <p className="mt-3 text-sm text-gray-400">
            Discover local shops & products in your area. 
            Buy online or visit your trusted neighborhood stores.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shops" className="hover:text-white">Browse Shops</Link></li>
            <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* For Shopkeepers */}
        <div>
          <h4 className="text-white font-semibold mb-3">For Shopkeepers</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/sign-up" className="hover:text-white">Join LocMart</Link></li>
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Seller Dashboard</Link></li>
            <li><Link href="/help" className="hover:text-white">Help Center</Link></li>
          </ul>
        </div>

        {/* Social & App Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Stay Connected</h4>
          <div className="flex space-x-4 mb-4">
            <Link href="#" aria-label="Facebook" className="hover:text-white"><Facebook size={20} /></Link>
            <Link href="#" aria-label="Instagram" className="hover:text-white"><Instagram size={20} /></Link>
            <Link href="#" aria-label="Twitter" className="hover:text-white"><Twitter size={20} /></Link>
            <Link href="#" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></Link>
          </div>
          <p className="text-sm text-gray-400">📱 Mobile App Coming Soon</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} LocMart. All rights reserved.
      </div>
    </footer>
  );
}
