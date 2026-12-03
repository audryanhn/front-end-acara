import { Button } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/router";

const RegisterSuccess = () => {
  const router = useRouter();
  return (
    <div className="flex w-screen flex-col items-center justify-center gap-2">
      <div className="flex w-full flex-col items-center gap-10 sm:w-1/3 lg:w-1/4">
        <Image
          src={"/images/general/logo.svg"}
          alt="logo"
          width={180}
          height={180}
        />
        <Image
          src={"/images/illustrations/email-send.svg"}
          alt="logo"

          width={300}
          height={300}
        />
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-default text-2xl font-bold">
          Create Account Success
        </p>
        <p className="text-xl font-semibold text-slate-500">
          Check your email for activation
        </p>
        <Button
          className={
            "border-default text-default mt-4 w-fit rounded-xl border bg-transparent"
          }
          onClick={() => router.push("/")}
        >
          Back To Home
        </Button>
      </div>
    </div>
  );
};

export default RegisterSuccess;
