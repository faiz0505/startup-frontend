
import { cn } from "@/lib/utils";
import React from "react";

const Stepper = ({ currentStep, steps }) => {
  return (
    <div className="flex justify-between items-center w-full mb-8 space-x-2">
      {steps.map((step, index) => {
        const stepIndex = index + 1;
        const isActive = stepIndex === currentStep;
        const isComplete = stepIndex < currentStep;

        return (
          <div key={step} className="flex-1 flex items-center flex-col md:flex-row">
            <div
              className={cn(
                "w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300",
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/50"
                  : isComplete
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-500"
              )}
            >
              {isComplete ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                stepIndex
              )}
            </div>
            <div className="hidden md:block ml-2 text-sm font-medium text-gray-700 whitespace-nowrap">
              {step}
            </div>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-1 mx-2 transition-colors duration-300 hidden sm:block",
                  isComplete ? "bg-green-500" : "bg-gray-200"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;