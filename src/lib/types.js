import { z } from 'zod'


// fullName: z.string().min(2, 'Full Name must be at least 2 characters'),

export const personalInfoFieldsScheama = z.object({
    firstName: z.string().min(1, 'First Name is required'),
    lastName: z.string().min(1, 'Last Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
})

export const professionalInfoFieldsSchema = z.object({
    occupation: z.string().min(2, 'Occupation must be at least 2 characters'),
    experience: z.string().min(1, 'Experience is required'),
    skills: z.string().min(2, 'Skills must be at least 2 characters'),
})