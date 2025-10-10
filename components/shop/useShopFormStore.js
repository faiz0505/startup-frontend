import { useEffect, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { shopFormSchema } from "@/lib/helpers/shopValidationSchema";

const STORAGE_KEY = "shopRegistrationDraft";

const defaultFormValues = {
  clerkId: "",
  ownerId: "",
  ownerName: "",
  shopName: "",
  description: "",
  categories: [],
  tags: [],
  contactEmail: "",
  contactPhone: "",
  website: "",
  social: { facebook: "", instagram: "", twitter: "" },
  address: {
    fullAddress: "",
    city: "",
    state: "",
    pincode: "",
    latitude: undefined,
    longitude: undefined,
  },
  logoUrl: "",
  imageUrls: [],
  plan: "pro",
  termsAccepted: false,
};

export const useShopFormStore = () => {
  const { user, isLoaded } = useUser();

  // Initialize form with React Hook Form
  const formMethods = useForm({
    resolver: zodResolver(shopFormSchema),
    mode: "onTouched",
    defaultValues: defaultFormValues,
  });

  const { reset, watch, getValues, setValue } = formMethods;

  // Watch all form fields for persistence
  const formValues = watch();

  // 1. Load data from localStorage and Clerk on mount
  useEffect(() => {
    if (!isLoaded) return;

    let savedData = {};
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          savedData = JSON.parse(stored);
        } catch (e) {
          console.error("Failed to parse localStorage data:", e);
        }
      }
    }

    // Clerk data always overrides stored owner/contact info
    const initialData = {
      ...defaultFormValues,
      ...savedData,
      clerkId: user?.id || "",
      ownerId: user?.publicMetadata?.userId || "",
      ownerName:
        `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
        savedData.ownerName ||
        "",
      contactEmail:
        user?.emailAddresses?.[0]?.emailAddress || savedData.contactEmail || "",
      // Auto-set the plan as required
      plan: "pro",
    };

    reset(initialData);
  }, [isLoaded, user, reset]);

  // 2. Save data to localStorage on every change
  useEffect(() => {
    if (isLoaded) {
      // Exclude Clerk and temporary fields before saving
      const dataToSave = {
        ...formValues,
        clerkId: undefined, // Don't save Clerk ID that might change
        ownerId: undefined,
        plan: undefined,
      };

      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      }
    }
  }, [formValues, isLoaded]);

  // 3. Clear persistence on successful submission
  const clearPersistence = useCallback(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
      console.log("Local storage cleared.");
    }
    reset(defaultFormValues);
  }, [reset]);

  return {
    ...formMethods,
    clearPersistence,
    isLoading: !isLoaded,
    initialData: getValues(),
  };
};
