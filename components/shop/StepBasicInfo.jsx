// components/StepBasicInfo.tsx

import { categories } from "@/lib/helpers/categories";
import React from "react";
import { UseFormReturn, Controller } from "react-hook-form";
import Select from "react-select"; // Use a library for multi-select

// NOTE: You would need to install react-select: npm install react-select
// And create a TagInput component for the tags field

const StepBasicInfo = ({ formMethods }) => {
  const {
    register,
    formState: { errors },
    control,
    getValues,
  } = formMethods;

  const ownerName = getValues("ownerName");

  const categoryOptions = categories.map((cat) => ({
    value: cat.slug,
    label: cat.name,
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-indigo-800">
        Shop Basic Information
      </h2>
      <p className="text-sm text-gray-500">
        Tell us about your shop and yourself.
      </p>

      {/* Owner Name (Editable, Pre-filled) */}
      <div>
        <label
          htmlFor="ownerName"
          className="block text-sm font-medium text-gray-700"
        >
          Owner Name (From Clerk)
        </label>
        <input
          id="ownerName"
          {...register("ownerName")}
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
          defaultValue={ownerName}
        />
        {errors.ownerName && (
          <p className="mt-1 text-sm text-red-600">
            {errors.ownerName.message}
          </p>
        )}
      </div>

      {/* Shop Name (Required) */}
      <div>
        <label
          htmlFor="shopName"
          className="block text-sm font-medium text-gray-700 required"
        >
          Shop Name *
        </label>
        <input
          id="shopName"
          {...register("shopName")}
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
        />
        {errors.shopName && (
          <p className="mt-1 text-sm text-red-600">{errors.shopName.message}</p>
        )}
      </div>

      {/* Description (Optional) */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700"
        >
          Description (Max 250 chars)
        </label>
        <textarea
          id="description"
          {...register("description")}
          rows={3}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
        />
      </div>

      {/* Categories (Required, Multi-select) */}
      <div>
        <label
          htmlFor="categories"
          className="block text-sm font-medium text-gray-700 required"
        >
          Shop Categories *
        </label>
        <Controller
          name="categories"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              options={categoryOptions}
              isMulti
              className="mt-1 block w-full sm:text-sm"
              placeholder="Select categories..."
              onChange={(selected) =>
                field.onChange(selected.map((s) => s.value))
              }
              value={categoryOptions.filter((option) =>
                field.value.includes(option.value)
              )}
            />
          )}
        />
        {errors.categories && (
          <p className="mt-1 text-sm text-red-600">
            {errors.categories.message}
          </p>
        )}
      </div>

      {/* Tags (Optional - Mock TagInput) */}
      <div>
        <label
          htmlFor="tags"
          className="block text-sm font-medium text-gray-700"
        >
          Tags (e.g., #local, #handmade)
        </label>
        {/* Placeholder for a custom TagInput component */}
        <input
          id="tags"
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 border"
          placeholder="Mock Tag Input - use a component for a better UX"
          disabled // Disable mock input for simplicity
        />
        <input type="hidden" {...register("tags")} />{" "}
        {/* Hidden field for RHF */}
      </div>
    </div>
  );
};

export default StepBasicInfo;
