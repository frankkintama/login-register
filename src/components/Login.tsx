import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormSchema } from "../lib/rules";
import "../App.css";

type LoginFormData = z.infer<typeof LoginFormSchema>;

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(LoginFormSchema)
    });

    const onSubmit = (data: LoginFormData): void => {
        const emailKey = data.email.trim().toLowerCase();
        const userDataRaw = localStorage.getItem(emailKey);

        if (!userDataRaw) {
            console.log("Email or Password is not matching with our record");
            return
        }

        try{
            const userData: {name: string; password: string} = JSON.parse(userDataRaw);

            if (userData.password === data.password) {
                console.log(`${userData.name}, you are successfuly logged in`)
            } else {
                console.log("Email or password is not matching with our record")
            }  
        } catch (error) {
            console.error('Error parsing user data', error)
        }
    }
    return (
        <div className='form-container' style={{ marginTop: "2rem" }}>
            <h2>Login Form</h2>

            <form className="App" onSubmit={handleSubmit(onSubmit)}>
                <input
                    type="email"
                    {...register("email")}
                    placeholder="Email"
                />
                {errors.email && 
                <span style={{ color: "red" }}>{errors.email.message}</span>}

                <input
                    type="password"
                    {...register("password")}
                    placeholder="Password"
                />
                {errors.password && 
                <span style={{ color: "red" }}>{errors.password.message}</span>}

                <input type="submit" 
                style={{ backgroundColor: "#a1eafb" }} />
            </form>
        </div>
    );
}

export default Login;