import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@/lib/api";
import { useNavigate, Link } from "react-router-dom";
import loginImage from "../assets/login.png";
import registerImage from "../assets/register.png";
import sliderImage from "../assets/slider.png";
import logo from "../assets/logo.svg";
import { useRef, useState } from "react";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: true }));
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setServerError("");
    try {
      const res = await api.post("/auth/login", values);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const errorResponse = (
          err as { response?: { data?: { message?: string } } }
        ).response;
        setServerError(errorResponse?.data?.message || "Login failed");
      } else {
        setServerError("Login failed");
      }
    }
  };

  return (
    <div className="h-full w-full box-border flex items-center bg-black text-white py-15">
      <div className="w-screen mx-auto flex flex-col md:flex-row items-center justify-around">
        <div className="md:w-1/2 h-full flex items-center">
          <Carousel
            plugins={[plugin.current]}
            className="w-[80%]"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent className="w-[90%] pl-10">
              {[loginImage, registerImage, sliderImage].map((image, index) => (
                <CarouselItem key={index}>
                  <img
                    src={image}
                    alt="Login Visual"
                    className="object-cover md:h-[75vh] rounded-4xl"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="w-1/2 md:pr-64 py-12">
          <div className="flex gap-2">
            <img src={logo} alt="Logo" className="h-15 mb-8 text-white" />
            <div>
              <h3 className="text-2xl">levitation</h3>
              <p>infotech</p>
            </div>
          </div>

          <h1 className="text-3xl font-bold mb-2">Let the Journey Begin!</h1>
          <p className="text-gray-400 mb-8 text-sm">
            This is basic login page which is used for levitation assignment
            purpose.
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({
                  field,
                }: {
                  field: import("react-hook-form").ControllerRenderProps<
                    { email: string; password: string },
                    "email"
                  >;
                }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter Email ID"
                        className="bg-softDark border-1 border-gray-600 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                    <span className="text-gray-400 text-sm">
                      This email will be displayed with your inquiry
                    </span>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({
                  field,
                }: {
                  field: import("react-hook-form").ControllerRenderProps<
                    { email: string; password: string },
                    "password"
                  >;
                }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter the Password"
                        className="bg-softDark text-white border-1 border-gray-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {serverError && (
                <p className="text-red-500 text-sm">{serverError}</p>
              )}

              <div className="flex justify-start gap-4 text-sm text-center text-gray-400">
                <Button className="bg-primary text-[#b3be66]">Login now</Button>
                <Link
                  to="#"
                  className="self-start underline text-grey-200 mt-2"
                >
                  Forgot password?
                </Link>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
