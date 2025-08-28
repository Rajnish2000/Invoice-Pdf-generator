import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.svg";
import registerImage from "../assets/register.png";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Register = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setServerError("");
    try {
      const registerData = await api.post("/auth/register", values);
      console.log(registerData);
      localStorage.setItem("token", registerData.data.token);
      navigate("/login");
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        // @ts-expect-error: err.response might exist on axios error
        setServerError(err.response?.data?.message || "Registration failed");
      } else {
        setServerError("Registration failed");
      }
    }
  };

  return (
    <div className="h-full w-full py-13.5 flex items-center bg-black text-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 px-8 py-12">
          <div className="flex gap-2">
            <img src={logo} alt="Logo" className="h-15 mb-8 text-white" />
            <div>
              <h3 className="text-2xl">levitation</h3>
              <p>infotech</p>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">Sign up to begin journey</h1>
          <p className="text-gray-400 mb-8 text-sm">
            This is basic signup page which is used for levitation assignment
            purpose.
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter your name"
                        className="bg-softDark border-1 border-gray-600 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter Email ID"
                        className="bg-softDark text-white border-1 border-gray-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter the Password"
                        className="bg-softDark border-1 border-gray-600 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {serverError && (
                <p className="text-sm text-red-500 text-center">
                  {serverError}
                </p>
              )}
              <div className="flex justify-start gap-4 text-sm text-center text-gray-400">
                <Button className="bg-primary text-[#b3be66]">Register</Button>
                <Link
                  to="/login"
                  className="text-center underline text-grey-200 mt-2"
                >
                  Already have account?{" "}
                </Link>
              </div>
            </form>
          </Form>
        </div>

        <div className="md:flex w-1/2 h-full md:-right-20 top-10 relative">
          <img
            src={registerImage}
            alt="Register Visual"
            className="object-cover w-full h-[90%] rounded-4xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Register;
