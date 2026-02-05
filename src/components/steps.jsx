import Formfield from "./formfield";

// --- Personal Info ---
const PersonalInfoField = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Personal Info</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Formfield
          id="firstName"
          label="First Name"
          placeholder="e.g. John"
          register={register}
          errors={errors}
        />
        <Formfield
          id="lastName"
          label="Last Name"
          placeholder="e.g. Doe"
          register={register}
          errors={errors}
        />
      </div>
      <Formfield
        id="email"
        label="Email"
        type="email"
        placeholder="john@example.com"
        register={register}
        errors={errors}
      />
      <Formfield
        id="phone"
        label="Phone"
        type="tel"
        placeholder="1234567890"
        maxLength={10}
        register={register}
        errors={errors}
      />
    </div>
  );
};

// --- Professional Info (Fixed Validation & Logic) ---
const ProfessionalInfofield = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Professional Info</h2>
      <Formfield
        id="company"
        label="Company"
        placeholder="Current Company"
        register={register}
        errors={errors}
      />
      
      {/* Fixed: Industry was duplicated in your original code */}
      <Formfield
        id="industry"
        label="Industry"
        placeholder="e.g. Tech, Finance"
        register={register}
        errors={errors}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Fixed: Values now match types.js schema exactly */}
        <div className="flex flex-col">
          <label htmlFor="experience" className="mb-1 text-sm font-medium text-gray-700">Years of Experience</label>
          <select
            id="experience"
            {...register("experience")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="">Select Experience</option>
            <option value="0-1">0-1 years</option>
            <option value="1-3">1-3 years</option>
            <option value="3-5">3-5 years</option>
            <option value="5-10">5-10 years</option>
            <option value="10+">10+ years</option>
          </select>
          {errors.experience && (
            <p className="text-red-500 text-sm mt-1">{errors.experience.message}</p>
          )}
        </div>

        {/* Added: Missing Skills Field required by Schema */}
        <div className="flex flex-col">
          <label htmlFor="skills" className="mb-1 text-sm font-medium text-gray-700">Skill Level</label>
          <select
            id="skills"
            {...register("skills")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="">Select Level</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
          {errors.skills && (
            <p className="text-red-500 text-sm mt-1">{errors.skills.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Billing Info ---
const BillingInfoField = ({ register, errors }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">Billing Info</h2>
      <Formfield
        id="cardNumber"
        label="Card Number"
        placeholder="1234 5678 1234 5678"
        maxLength={16}
        register={register}
        errors={errors}
      />
      <Formfield
        id="cardHolderName"
        label="Card Holder Name"
        placeholder="Name on card"
        register={register}
        errors={errors}
      />
      <div className="grid grid-cols-2 gap-4">
        <Formfield
          id="expiryDate"
          label="Expiry Date"
          placeholder="MM/YY"
          maxLength={5}
          register={register}
          errors={errors}
        />
        <Formfield
          id="cvv"
          label="CVV"
          placeholder="123"
          maxLength={4}
          register={register}
          errors={errors}
        />
      </div>
    </div>
  );
};

export { PersonalInfoField, ProfessionalInfofield, BillingInfoField };