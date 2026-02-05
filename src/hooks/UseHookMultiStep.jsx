import { useState } from "react";
import {
  billingInfoFieldsSchema,
  personalInfoFieldsSchema,
  professionalInfoFieldsSchema,
} from "../schema/types.js";
import { Briefcase, CreditCardIcon, User } from "lucide-react";

const stepsSchemas = [
  personalInfoFieldsSchema,
  professionalInfoFieldsSchema,
  billingInfoFieldsSchema,
];

// eslint-disable-next-line react-refresh/only-export-components
export const steps = [
  {
    id: "personal",
    name: "Personal Info",
    icons: User,
  },
  {
    id: "professional",
    name: "Professional Info",
    icons: Briefcase,
  },
  {
    id: "billing",
    name: "Billing Info",
    icons: CreditCardIcon,
  },
];

export default function UseHookMultiStep() {
    
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === steps.length - 1;

  const getCurrentStepSchema = () => {
    return stepsSchemas[currentStepIndex];
  };

  const gotonext = () => {
    if (isLastStep) return;
    setCurrentStepIndex((prev) => prev + 1);
  };

  const gotoback = () => {
    if (isFirstStep) return;
    setCurrentStepIndex((prev) => prev - 1);
  };

  const updateFormData = (newData) => {
    setFormData((prev) => ({ ...prev, ...newData }));
  };

  const submitform = (data) => {
    setIsSubmitted(true);
    console.log("Final Form Data:", data);
  };

  const resetForm = () => {
    setFormData({});
    setCurrentStepIndex(0);
    setIsSubmitted(false);
  };

  return {
    currentStepIndex,
    formData,
    isFirstStep,
    isLastStep,
    isSubmitted,
    steps,

    gotonext,
    gotoback,
    updateFormData,
    submitform,
    resetForm,
    getCurrentStepSchema,
  }
}
