import React from "react";

const FormNavigation = ({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  isSubmitting,
  isNextDisabled,
}) => {
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
      <button
        type="button"
        onClick={onBack}
        disabled={currentStep === 1 || isSubmitting}
        className={`py-2 px-4 rounded-lg text-indigo-700 bg-white border border-indigo-200 shadow-sm transition-colors duration-200 ${
          currentStep === 1 || isSubmitting
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-indigo-50"
        }`}
      >
        &larr; Back
      </button>

      <button
        type={isLastStep ? "submit" : "button"}
        onClick={isLastStep ? undefined : () => onNext(currentStep)}
        disabled={isSubmitting || isNextDisabled}
        className={`py-2 px-6 rounded-lg font-semibold text-white transition-colors duration-300 ${
          isSubmitting || isNextDisabled
            ? "bg-gray-400 cursor-not-allowed"
            : isLastStep
            ? "bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/50"
            : "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/50"
        }`}
      >
        {isSubmitting
          ? "Processing..."
          : isLastStep
          ? "Register Shop"
          : "Next Step \u2192"}
      </button>
    </div>
  );
};

export default FormNavigation;
