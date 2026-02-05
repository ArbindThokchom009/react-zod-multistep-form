import React from "react";

const Formfield = ({ id, label, type = "text", placeholder, maxLength, register, errors }) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(id)}
        className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-all duration-200
          ${errors[id] 
            ? "border-red-500 focus:ring-4 focus:ring-red-100 bg-red-50" 
            : "border-gray-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white hover:border-gray-400"
          }`}
      />
      {errors[id] && (
        <p className="text-red-600 text-xs font-medium animate-pulse">
          {errors[id]?.message}
        </p>
      )}
    </div>
  );
};

export default Formfield;