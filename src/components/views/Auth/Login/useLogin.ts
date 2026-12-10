import { ILogin } from "@/types/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

const useLogin = () => {
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(true);

  const toggleVisible = () => setIsVisible(!isVisible);

  const loginSchema = yup.object().shape({
    identifier: yup.string().required("Please enter your username or email"),

    password: yup.string().min(8).required("Please enter your password"),
  });
  const callbackUrl: string = (router.query.callbackUrl as string) || "/";

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const loginService = async (payload: ILogin) => {
    const result = await signIn("credentials", {
      ...payload,
      redirect: false,
      callbackUrl,
    });

    if (result?.error && result.status === 401) {
      throw new Error("Your username and password is not match");
    }
  };

  const { mutate: mutateLogin, isPending: isPendingLogin } = useMutation({
    mutationFn: loginService,
    onError(error) {
      setError("root", { message: error.message });
    },
    onSuccess: () => {
      router.push(callbackUrl);
      reset();
    },
  });

  const handleLogin = (data: ILogin) => mutateLogin(data);

  return {
    isVisible,
    toggleVisible,
    control,
    errors,
    handleSubmit,
    handleLogin,
    isPendingLogin,
  };
};

export default useLogin;
