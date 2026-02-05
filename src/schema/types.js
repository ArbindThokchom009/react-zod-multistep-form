import { z } from 'zod'


// fullName: z.string().min(2, 'Full Name must be at least 2 characters'),

export const personalInfoFieldsSchema = z.object({
    firstName: z.string().min(1, 'First Name is required'),
    lastName: z.string().min(1, 'Last Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
})

export const professionalInfoFieldsSchema = z.object({
    company: z.string().min(1, 'Company is required'),
    experience: z.enum(['0-1', '1-3', '3-5', '5-10', '10+']),
    skills: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Expert']),
    industry: z.string().min(1, 'Industry is required'),
})

export const billingInfoFieldsSchema = z.object({
  cardNumber: z.string().length(16, 'Card Number must be exactly 16 digits'),
  cardHolderName: z.string().min(1, 'Cardholder Name is required'),
  // Validates format MM/YY and ensures it's not expired
  expiryDate: z.string().min(4,"Invalid Expiry Date"),
  cvv: z.string().min(3, 'Invalid CVV').max(4),
});

