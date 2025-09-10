import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterFormSchema } from "../lib/rules";
import "../App.css";

type RegisterFormData = z.infer<typeof RegisterFormSchema>;

function Register() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(RegisterFormSchema)
    });

    const onSubmit = (data: RegisterFormData): void => {
    const emailKey = data.email.trim().toLowerCase();
    const existingUser = localStorage.getItem(emailKey);

    if (existingUser) {
      console.log("Email is already registered!");
    } else {
      const userData = {
        name: data.name,
        email: emailKey,
        password: data.password,
      };

      localStorage.setItem(emailKey, JSON.stringify(userData));
      console.log(`${data.name} has been successfully registered`);
    }
  };

    return (
        <div className='form-container'>
            <h2>Registration Form</h2>

            <form className="App" onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="text"
                    {...register("name")}
                    placeholder="Name"
                />
                {errors.name && 
                <span style={{ color: "red" }}>{errors.name.message}</span>}

                <input
                    type="email"
                    {...register("email")}
                    placeholder="Email"
                />
                {errors.email && 
                <span style={{ color: "red" }}>{errors.email.message}</span>}

                <input
                    type="password"
                    {...register("password",)}
                    placeholder="Password"
                />
                {errors.password && 
                <span style={{ color: "red" }}>{errors.password.message}</span>}

                <input
                    type="password"
                    {...register("confirmPassword")}
                    placeholder="Confirm password"
                />
                {errors.confirmPassword && 
                <span style={{ color: "red" }}>{errors.confirmPassword.message}</span>}

                <input type="submit" value="Register" style={{ backgroundColor: "#a1eafb" }} />
            </form>
        </div>
    );
}

export default Register;