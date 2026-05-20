import { z } from 'zod';

export const AddVehicleSchema = z.object({
  name: z.string().min(3, 'Vehicle name must be at least 3 characters.'),
  type: z.enum(['2W', '4W', 'EV']),
  model: z.string().min(2, 'Model must be at least 2 characters.'),
  number: z
    .string()
    .min(6, 'Vehicle number must be at least 6 characters.')
    .regex(
      /^[A-Z]{2}[ -]?[0-9]{1,2}(?: [A-Z])?(?: [A-Z]*)? [0-9]{4}$/,
      'Please enter a valid vehicle number (e.g., MH 12 AB 1234).'
    ),
});

export type AddVehicleValues = z.infer<typeof AddVehicleSchema>;

export const AddLogEntrySchema = z.object({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Please enter a valid date.',
  }),
  category: z.enum(['Fuel', 'Service', 'Repair', 'Other']),
  description: z.string().min(3, 'Description must be at least 3 characters.'),
  cost: z.coerce.number().min(0, 'Cost must be a positive number.'),
  odometer: z.coerce
    .number()
    .min(0, 'Odometer reading must be a positive number.'),
});

export type AddLogEntryValues = z.infer<typeof AddLogEntrySchema>;
