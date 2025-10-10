"use client";
import React, { useState } from "react";
import { User, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUpdateRole } from "@/hooks/useUsers";
import { useRouter } from "next/navigation";

const roles = [
  {
    key: "customer",
    title: "Customer",
    description:
      "Discover local shops, browse products, and place orders easily.",
    icon: <User className="w-8 h-8 text-green-600" />,
  },
  {
    key: "shopkeeper",
    title: "Shopkeeper",
    description:
      "Showcase your store online and reach more customers in your area.",
    icon: <Store className="w-8 h-8 text-blue-600" />,
  },
];

const OnboardingPage = () => {
  const [selectedRole, setSelectedRole] = useState("customer");
  const { mutate, isPending } = useUpdateRole();
  const router = useRouter();
  const handleContinue = () => {
    mutate(
      { role: selectedRole },
      {
        onSuccess: (res) => {
          if (res.data.data.role === "shopkeeper") {
            router.push("/onboarding/register-shop");
          } else router.push("/");
        },
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-white px-4">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        <h1 className="text-3xl font-semibold text-center mb-6">
          Choose Your Role
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Select how you’ll use LocMart
        </p>

        <div className="grid gap-4">
          {roles.map((role) => (
            <div
              key={role.key}
              onClick={() => setSelectedRole(role.key)}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                selectedRole === role.key
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div>{role.icon}</div>
              <div>
                <h3 className="font-medium text-lg">{role.title}</h3>
                <p className="text-sm text-gray-500">{role.description}</p>
              </div>
            </div>
          ))}
        </div>

        <Button
          onClick={handleContinue}
          disabled={isPending}
          className="w-full mt-8 py-3 text-base"
        >
          {isPending ? "Updating..." : "Continue"}
        </Button>
      </div>
    </div>
  );
};

export default OnboardingPage;
