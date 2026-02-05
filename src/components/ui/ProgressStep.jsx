import { Check } from "lucide-react";
import React from "react";

function ProgressStep({ currentStep, steps }) {
  return (
    <div className="flex justify-between items-center w-full px-2">
      {steps.map((step, index) => {
        const Icon = step.icons;
        const isCompleted = index < currentStep; 
        const isCurrent = index === currentStep; 
        
        return (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center relative z-10">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 border-2 
                ${isCompleted || isCurrent 
                  ? "bg-white border-indigo-600 text-indigo-600" 
                  : "bg-gray-200 border-gray-300 text-gray-500"}`}
              >
                {isCompleted ? (
                  <Check className="w-6 h-6" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              <span className={`text-xs mt-2 font-medium uppercase tracking-wider ${isCurrent ? 'text-white' : 'text-indigo-200'}`}>
                {step.name}
              </span>
            </div>
            
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div 
                className={`flex-1 h-1 mx-2 rounded transition-all duration-300 
                ${isCompleted ? "bg-indigo-400" : "bg-indigo-800"}`}
              ></div>
             )}
          </div>
        );
      })}
    </div>
  );
}

export default ProgressStep;