import { z } from "zod"


export const passwordRules = z
  .string()
  .min(1, {message: "Not be empty." })
  .min(5, {message: "Password must be at least 5 characters long." })
  .regex(/[a-zA-Z]/, {message: "Contain at least one letter." })
  .regex(/[0-9]/, {message: "Contain at least one number." })
  .regex(/[^a-zA-Z0-9]/, {message: "Contain at least one special character." })
  .trim();

export const LoginFormSchema = z.object ({
    email: z.email('Please enter a valid email').trim(),
    password: passwordRules
})

export const RegisterFormSchema = z.object({
    name: z
        .string()
        .min(5, {message: "Name must be at least 5 characters long."})
        .max(20, {message: "Name must not be longer than 20 characters long"}),
    email: z.email({message: 'Please enter a valid email.'}).trim(),
    password: passwordRules,
    confirmPassword: z.string().trim()
}).superRefine((val, ctx) => {
    if (val.password !== val.confirmPassword) {
        ctx.addIssue({
            code: 'custom',
            message: 'Password fields do not match.',
            path: ['confirmPassword']
        })
    }
})