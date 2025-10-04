"use client";

import React from "react";
import Link from "next/link";
import { useUser, SignOutButton } from "@clerk/nextjs";

const Header = () => {
  const { isSignedIn, user } = useUser();

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-2xl font-bold text-gray-900 dark:text-white"
        >
          LocMart
        </Link>

        {/* Navigation / Auth buttons */}
        <div className="flex items-center gap-4">
          {isSignedIn ? (
            <>
              <Link
                href="/profile"
                className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition"
              >
                {user?.firstName || "Profile"}
              </Link>
              <SignOutButton>
                <button className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 transition">
                  Sign Out
                </button>
              </SignOutButton>
            </>
          ) : (
            <>
              <Link
                href="/sign-in" // your custom sign-in page
                className="px-4 py-2 rounded-md border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up" // your custom sign-up page
                className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
