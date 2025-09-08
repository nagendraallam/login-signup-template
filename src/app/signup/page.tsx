"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";

import Input from "@/components/Input";
import Button from "@/components/Button";
import { signupSchema } from "@/lib/validations";

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupFormData) => {
    // Here you would typically handle signup logic
    console.log("Signup data:", data);
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-white">
      <div className="bg-[#016A5E] w-full text-white py-8 px-4 text-center">
        <h1 className="text-4xl font-bold pb-6">Create new Account</h1>
      </div>

      <div className=" p-10 w-[80vw] space-y-8">
        <form
          className="mt-8 space-y-6 w-full"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="grid grid-cols-1  w-full h-fit md:grid-cols-2 gap-6 space-y-6">
            <div className="w-full text-md text-gray-500 font-bold ">
              <Input
                label="NAME"
                type="text"
                placeholder="NAME"
                className="w-full  focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                {...register("name")}
                error={errors.name?.message}
              />
            </div>

            <div className="w-full text-md text-gray-500 font-bold">
              <Input
                label="USERNAME"
                type="text"
                className="w-full  focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                placeholder="USERNAME"
                {...register("username")}
                error={errors.username?.message}
              />
            </div>

            <div className="w-full text-md text-gray-500 font-bold">
              <Input
                label="EMAIL"
                type="email"
                placeholder="EMAIL"
                className="w-full  focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                {...register("email")}
                error={errors.email?.message}
              />
            </div>
            <div className="w-full text-md text-gray-500 font-bold">
              <Input
                label="PHONE NO."
                type="tel"
                placeholder="PHONE NO."
                className="w-full focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                {...register("phone")}
                error={errors.phone?.message}
              />
            </div>
            <div className="w-full text-md text-gray-500 font-bold">
              <div className="w-full text-md text-gray-500 font-bold">
                NEW PASSWORD
              </div>
              <div className="w-full text-md text-gray-500 font-bold">
                <Input
                  label="NEW PASSWORD"
                  type="password"
                  className="w-full focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                  {...register("password")}
                  error={errors.password?.message}
                />
              </div>
            </div>

            <div className="w-full text-md text-gray-500 font-bold">
              <div className="w-full text-md text-gray-500 font-bold">
                CONFIRM NEW PASSWORD
              </div>
              <Input
                label="CONFIRM NEW PASSWORD"
                type="password"
                className="w-full focus:bg-[#EDEDEE] px-4 py-2 rounded-t-md"
                {...register("confirmPassword")}
                error={errors.confirmPassword?.message}
              />
            </div>
          </div>

          <div className="mt-8 w-full flex justify-end">
            <Button type="submit" className="w-fit px-12 py-4">
              SIGN UP
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
