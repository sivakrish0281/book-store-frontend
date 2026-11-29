import z from "zod";
  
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
    email: z.string().trim().min(3, "min 3 char required").max(35, "Maximum 35 characters allowed").email("enter valid email"),
    password: z.string().min(8, "Password must contain at least 8 characters").max(35, "Maximum 35 characters allowed")
    .regex(/[A-Z]/, "At least one uppercase letter required")
    .regex(/[a-z]/, "At least one lowercase letter required")
    .regex(/[0-9]/, "At least one number required")
    .regex(/[^A-Za-z0-9]/, "At least one special character required"),
  });
