// register-shop/page.tsx
// This component should be a client component for Clerk and localStorage to work.

"use client";
import React, { useState, useMemo } from "react";
import { useUser } from "@clerk/nextjs";
import { step1Schema, step2Schema, step3Schema, step4Schema } from "@/lib/helpers/shopValidationSchema";
import StepBasicInfo from "@/components/shop/StepBasicInfo";
import Stepper from "@/components/common/Stepper";
import FormNavigation from "@/components/shop/FormNavigation";
import { useShopFormStore } from "@/components/shop/useShopFormStore";

// --- MOCK COMPONENTS FOR DEMO PURPOSES ---
const MockStep = ({ title, content }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-indigo-800">{title}</h2>
    <p className="text-sm text-gray-500">{content}</p>
    <div className="h-40 bg-gray-50 p-4 rounded-lg text-gray-600 border border-dashed border-gray-300 flex items-center justify-center">
      {`Placeholder for ${title} component.`}
    </div>
  </div>
);
const StepContactMock = ({ formMethods }) => (
  <MockStep
    title="Contact Details"
    content="This step would handle Contact Email (read-only), Phone (required), Website, and Social Links."
  />
);
const StepAddressMock = ({ formMethods }) => (
  <MockStep
    title="Address"
    content="This step would handle Full Address (required), City, State, Pincode, and Geolocation button."
  />
);
const StepMediaPlanMock = ({ formMethods }) => (
  <MockStep
    title="Media & Plan"
    content={`This step would handle Logo Upload, Additional Images, Plan (Pro, free for 1 month 🎉), and the Terms checkbox (required).`}
  />
);
// --- END MOCK COMPONENTS ---

const stepSchemas = [step1Schema, step2Schema, step3Schema, step4Schema];
const stepNames = ["Basic Info", "Contact Details", "Address", "Media & Plan"];
const TOTAL_STEPS = stepNames.length;

export default function RegisterShopPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Get form methods and Clerk/persistence logic
  const formMethods = useShopFormStore();
  const {
    handleSubmit,
    formState: { isSubmitting, isValid, errors, isDirty },
    clearPersistence,
    trigger,
    getValues,
  } = formMethods;
  const { user, isLoaded } = useUser();

  // Determine the fields to validate for the current step
  const currentStepSchema = useMemo(() => {
    return stepSchemas[currentStep - 1];
  }, [currentStep]);

  // Check if the next button should be disabled (simple check for required fields in the current step)
  const isNextDisabled = useMemo(() => {
    const fieldNames = Object.keys(currentStepSchema.shape);

    // Check if any required field for the current step has an error
    return (
      fieldNames.some((name) => errors[name] !== undefined) &&
      !isValid &&
      isDirty
    );
  }, [errors, isValid, isDirty, currentStepSchema]);

  // Handler for "Next Step"
  const handleNext = async (step) => {
    setSubmitError(null);
    // Trigger validation only for fields in the current step's schema
    const fieldsToValidate = Object.keys(currentStepSchema.shape);
    const result = await trigger(fieldsToValidate);

    if (result) {
      setCurrentStep(step + 1);
    } else {
      // Show error toast if validation failed
      // console.error("Validation failed for step", step);
    }
  };

  // Handler for "Back"
  const handleBack = () => {
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  // Handler for final submission
  const onSubmit = (data) => {
    setSubmitError(null);
    console.log("--- FINAL SHOP REGISTRATION DATA ---");
    console.log(JSON.stringify(data, null, 2));
    console.log("------------------------------------");

    // Mock API Submission Success
    setTimeout(() => {
      setIsSubmitted(true);
      clearPersistence();
      // In a real app, you would navigate away or show a complex success page.
      alert("Shop registration successful! 🎉 (Data logged to console)"); // Use a real toast in production
    }, 1500);
  };


  // Step Content Mapping
  const StepContent = useMemo(() => {
    switch (currentStep) {
      case 1:
        return <StepBasicInfo formMethods={formMethods} />;
      case 2:
        // return <StepContact formMethods={formMethods} />;
        return <StepContactMock formMethods={formMethods} />; // Use mock
      case 3:
        // return <StepAddress formMethods={formMethods} />;
        return <StepAddressMock formMethods={formMethods} />; // Use mock
      case 4:
        // return <StepMediaPlan formMethods={formMethods} />;
        return <StepMediaPlanMock formMethods={formMethods} />; // Use mock
      default:
        return null;
    }
  }, [currentStep, formMethods]);
  // Clerk Loading State
  if (!isLoaded || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl font-medium text-indigo-600">
          Loading shopkeeper data...
        </p>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100">
        <div className="bg-white p-10 rounded-xl shadow-2xl text-center max-w-lg w-full">
          <p className="text-7xl mb-4 animate-bounce">🎉</p>
          <h1 className="text-3xl font-bold text-green-600 mb-4">
            Registration Complete!
          </h1>
          <p className="text-gray-600 mb-6">
            Your shop **{getValues("shopName")}** has been successfully
            registered. You are on the Pro plan free for 1 month.
          </p>
          <button
            onClick={() => window.location.reload()} // Mock redirect to dashboard
            className="py-2 px-6 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-indigo-50 to-purple-100">
      {/* Header/Clerk User Info */}
      <div className="flex justify-between items-center mb-8 max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-indigo-900 hidden sm:block">
          Register Your Shop
        </h1>
        <div className="flex items-center space-x-3 bg-white p-2 rounded-full shadow-lg">
          <img
            src={user.imageUrl}
            alt={user.firstName || "User"}
            className="w-8 h-8 rounded-full"
          />
          <span className="text-sm font-medium text-gray-700 hidden sm:block">
            {user.firstName} {user.lastName} (Shopkeeper)
          </span>
        </div>
      </div>

      {/* Main Form Card Container */}
      <div className="max-w-4xl mx-auto bg-white backdrop-blur-md bg-opacity-80 p-6 md:p-10 rounded-xl shadow-2xl border border-white/50">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Stepper / Progress Bar */}
          <Stepper currentStep={currentStep} steps={stepNames} />

          <hr className="mb-8 border-indigo-100" />

          {/* General Form Error */}
          {submitError && (
            <div className="p-3 mb-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              <p className="font-medium">Submission Error:</p>
              <p className="text-sm">{submitError}</p>
            </div>
          )}

          {/* Step Content (Animated transitions are missing, would require Framer Motion) */}
          <div className="min-h-[300px] transition-all duration-500 ease-in-out">
            {StepContent}
          </div>

          {/* Navigation Buttons */}
          <FormNavigation
            currentStep={currentStep}
            totalSteps={TOTAL_STEPS}
            onNext={handleNext}
            onBack={handleBack}
            isSubmitting={isSubmitting}
            isNextDisabled={isNextDisabled}
          />
        </form>

        {/* Persistence Info */}
        <p className="mt-4 text-xs text-center text-gray-400">
          *Your progress is automatically saved to local storage.*
        </p>
      </div>
    </div>
  );
}
