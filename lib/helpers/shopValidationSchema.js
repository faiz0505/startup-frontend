import { z } from "zod";

// Base schema for the entire multi-step form
export const shopFormSchema = z.object({
  // Clerk/Owner Info (Hidden/Pre-filled)
  clerkId: z.string().min(1, "Clerk ID is required"),
  ownerId: z.string().optional(), // Public Metadata: user.publicMetadata.userId
  ownerName: z.string().min(1, "Owner Name is required"),

  // Step 1: Basic Info
  shopName: z.string().min(3, "Shop Name must be at least 3 characters"),
  description: z.string().optional(),
  categories: z.array(z.string()).min(1, "Please select at least one category"),
  tags: z.array(z.string()).optional(),

  // Step 2: Contact Details
  contactEmail: z.string().email("Invalid email address"), // Read-only from Clerk
  contactPhone: z.string().min(10, "Phone number is required"),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
  social: z
    .object({
      facebook: z.string().url("Invalid URL").optional().or(z.literal("")),
      instagram: z.string().url("Invalid URL").optional().or(z.literal("")),
      twitter: z.string().url("Invalid URL").optional().or(z.literal("")),
    })
    .optional(),

  // Step 3: Address
  address: z.object({
    fullAddress: z.string().min(5, "Full Address is required"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    pincode: z.string().min(4, "Pincode is required"),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
  }),

  // Step 4: Media & Plan
  logoUrl: z.string().optional(),
  imageUrls: z.array(z.string()).optional(),
  plan: z.literal("pro").default("pro"), // Auto-set
  termsAccepted: z
    .boolean()
    .refine((val) => val === true, "You must accept the terms and conditions"),
});

// Schemas for individual steps (used for 'trigger' validation)
export const step1Schema = shopFormSchema.pick({
  shopName: true,
  description: true,
  categories: true,
  tags: true,
  ownerName: true,
});

export const step2Schema = shopFormSchema.pick({
  contactEmail: true,
  contactPhone: true,
  website: true,
  social: true,
});

export const step3Schema = shopFormSchema.pick({
  address: true,
});

export const step4Schema = shopFormSchema.pick({
  logoUrl: true,
  imageUrls: true,
  plan: true,
  termsAccepted: true,
});
