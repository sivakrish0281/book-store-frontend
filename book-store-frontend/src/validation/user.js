import z from "zod";

export const userDetailSchema = z.object({
    firstName: z.string()
      .trim()
      .min(2, "Minimum 2 characters required")
      .max(25, "Maximum 25 characters allowed"),

    lastName: z.string()
      .trim()
      .min(2, "Minimum 2 characters required")
      .max(15, "Maximum 15 characters allowed"),

    gender: z.enum(["Male", "Female", "Other"], {
      error: "Please select your gender",
    }),

    email: z.string()
      .trim()
      .email("Enter a valid email")
      .max(50, "Email cannot exceed 50 characters"),

    mobile: z.string()
      .trim()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

    dob: z.string()
      .min(1, "Date of birth is required")
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date")
      .refine((value) => {
        const date = new Date(`${value}T00:00:00`);

        return (
          !Number.isNaN(date.getTime()) &&
          date.getFullYear() === Number(value.slice(0, 4)) &&
          date.getMonth() + 1 === Number(value.slice(5, 7)) &&
          date.getDate() === Number(value.slice(8, 10))
        );
      }, "Enter a valid calendar date")
      .refine((value) => value <= getToday(), {
        message: "Date of birth cannot be in the future",
      }),
    address: z.object({
      streetNo: z.string()
        .trim()
        .min(1, "Street number is required")
        .max(20, "Street number cannot exceed 20 characters")
        .regex(/^[a-zA-Z0-9/-]+$/, "Enter a valid street number"),

      streetName: z.string()
        .trim()
        .min(2, "Minimum 2 characters required")
        .max(100, "Maximum 100 characters allowed"),

      city: z.string()
        .trim()
        .min(2, "Minimum 2 characters required")
        .max(35, "Maximum 35 characters allowed"),

      state: z.string()
        .trim()
        .min(2, "Minimum 2 characters required")
        .max(50, "Maximum 50 characters allowed"),

      pinCode: z.string()
        .trim()
        .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit Indian PIN code"),
    }),
  });
  
  export const userRegisterSchema = z.object({
    name: z.string().trim().min(3, "Minimum 3 characters required").max(35, "Maximum 35 characters allowed"),
    email: z.string().trim().min(3, "min 3 char required").max(35, "Maximum 35 characters allowed").email("enter valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters").max(35, "Maximum 35 characters allowed")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),
  });
  
  export const userLoginSchema = z.object({
    email: z.string().trim().min(1, "min 1 char required").email("enter valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),
  });

  const getToday = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
