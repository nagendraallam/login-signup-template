"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";

import Input from "@/components/Input";
import Button from "@/components/Button";
import { loginSchema } from "@/lib/validations";

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    // Here you would typically handle login logic
    console.log("Login data:", data);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="bg-[#016A5E] text-white py-8 px-4 text-center">
        <h1 className="text-4xl font-bold">Login</h1>
        <p className="mt-2 text-xl">Sign in to continue</p>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          <form
            className="mt-8 space-y-6 flex flex-col items-center"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className=" w-full">
              <div className="w-full ml-2 text-[#016A5E] font-bold">
                USERNAME
              </div>
              <Input
                label="USERNAME"
                type="text"
                className=" px-4"
                {...register("username")}
                error={errors.username?.message}
              />
              <div className="w-full ml-2 mt-8 text-[#016A5E] font-bold">
                NEW PASSWORD
              </div>
              <Input
                label="NEW PASSWORD"
                type="password"
                className=" px-4"
                {...register("password")}
                error={errors.password?.message}
              />
            </div>

            <div className="mt-8">
              <Button
                type="submit"
                className="w-fit cursor-pointer hover:bg-emerald-800 px-12"
              >
                LOGIN
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 font-bold">
                Don&apos;t have Account?{" "}
                <Link
                  href="/signup"
                  className=" hover:text-emerald-800 font-bold underline"
                >
                  SignUp
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
