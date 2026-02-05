import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MultipleStepForm from "../hooks/UseHookMultiStep";
import ProgressStep from "./ui/ProgressStep";
import CardContent from "./ui/CardContent";
import {
  BillingInfoField,
  PersonalInfoField,
  ProfessionalInfofield,
} from "./steps";

export const MultiStepForm = () => {
  const {
    currentStepIndex,
    formData,
    steps,
    getCurrentStepSchema,
    gotonext,
    gotoback,
    isFirstStep,
    isLastStep,
    updateFormData,
    submitform,
  } = MultipleStepForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    reset,
  } = useForm({
    // 🚩 FIX: Call the function to get the actual schema object
    resolver: zodResolver(getCurrentStepSchema()), 
    mode: "onChange",
    defaultValues: formData,
  });

  // Sync form data when moving between steps
  useEffect(() => {
    reset(formData);
  }, [currentStepIndex,formData, reset]); // Removed formData to avoid re-render loops

  const onNext = async (data) => {
    const isValid = await trigger();
    if (!isValid) return;

    const updateData = { ...formData, ...data };
    updateFormData(updateData);

    if (isLastStep) {
      try {
        submitform(updateData);
      } catch (error) {
        console.error("Error submitting form:", error);
      }
    } else {
      gotonext();
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 p-4 font-sans">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 pt-8 pb-8">
          <ProgressStep currentStep={currentStepIndex} steps={steps} />
        </div>

        {/* Form Body */}
        <CardContent>
          <form onSubmit={handleSubmit(onNext)} className="flex flex-col min-h-85">
            {/* Step Content with Fade Animation */}
            <div className="grow animate-fadeIn">
              {currentStepIndex === 0 && (
                <PersonalInfoField register={register} errors={errors} />
              )}
              {currentStepIndex === 1 && (
                <ProfessionalInfofield register={register} errors={errors}/>
              )}
              {currentStepIndex === 2 && (
                <BillingInfoField register={register} errors={errors} />
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 mt-auto border-t border-gray-100">
              <button
                type="button"
                onClick={gotoback}
                disabled={isFirstStep}
                className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-colors
                  ${isFirstStep 
                    ? "text-gray-300 cursor-not-allowed" 
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
              >
                Back
              </button>
              
              <button
                type="submit"
                className="px-8 py-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl active:scale-95 transition-all text-sm font-medium"
              >
                {isLastStep ? "Complete" : "Continue"}
              </button>
            </div>
          </form>
        </CardContent>
      </div>
      
      {/* Simple Fade In Animation Style */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default MultiStepForm;