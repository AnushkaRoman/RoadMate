import { z } from "zod";

export const FindFuelFormSchema = z
  .object({
    vehicleType: z.enum(["2W", "4W", "EV"], {
      required_error: "Please select a vehicle type.",
    }),
    currentLocation: z.string().min(3, "Please enter a valid location."),
    fuelType: z.string().optional(),
    chargeType: z.string().optional(),
    rangeNeeded: z.coerce
      .number({ invalid_type_error: "Please enter a number" })
      .min(1, "Please enter a range greater than 0."),
  })
  .superRefine((data, ctx) => {
    if (data.vehicleType === "EV" && !data.chargeType) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["chargeType"],
        message: "Charge type is required for EVs.",
      });
    }
    if (
      (data.vehicleType === "2W" || data.vehicleType === "4W") &&
      !data.fuelType
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["fuelType"],
        message: "Fuel type is required for non-EVs.",
      });
    }
  });

export type FindFuelFormValues = z.infer<typeof FindFuelFormSchema>;
