import { cn } from "@/utils/cn";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import {
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Link,
  Spinner,
  TextField,
} from "@heroui/react";
import Image from "next/image";
import { Controller } from "react-hook-form";
import useRegister from "./useRegister";

const Register = () => {
  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    visiblePassword,
    handleVisiblePassword,
    control,
    errors,
    handleRegister,
    handleSubmit,
    isPendingRegister,
  } = useRegister();

  return (
    <div className="flex w-full flex-col items-center justify-center gap-10 lg:flex-row lg:gap-20">
      <div className="flex w-full flex-col items-center gap-10 sm:w-1/3 lg:w-1/4">
        <Image
          src={"/images/general/logo.svg"}
          alt="logo"
          width={180}
          height={180}
        />
        <Image
          src={"/images/illustrations/login.svg"}
          alt="logo"
          className="w-2/3 lg:w-full"
          width={1024}
          height={1024}
        />
      </div>

      <Card className="flex w-full rounded-2xl border border-slate-200 p-6 shadow-xl sm:w-2/3 lg:w-1/4">
        <Card.Header>
          <Card.Title className="text-default text-2xl font-bold">
            Create Account
          </Card.Title>
          <Card.Description className="text-sm">
            Have an Account?&nbsp;
            <Link href="/auth/login" className={"text-default"}>
              Login Here
            </Link>
            {errors.root && (
              <p className="text-default mb-2 font-medium">
                {errors?.root?.message}
              </p>
            )}
          </Card.Description>
        </Card.Header>
        <Form onSubmit={handleSubmit(handleRegister)}>
          <Card.Content>
            <div className="flex flex-col gap-6">
              <Controller
                name="fullName"
                control={control}
                render={({ field }) => (
                  <TextField
                    name="text"
                    type="text"

                    isInvalid={errors.fullName !== undefined}
                  >
                    <div className="floating-field">
                      <Label
                        className={cn(
                          "text-slate-500",
                          errors.fullName !== undefined && "text-default",
                        )}
                      >
                        Fullname
                      </Label>
                      <Input
                        {...field}
                        className={"w-full border border-slate-300 py-4"}
                        placeholder=""
                        autoComplete="off"
                      />
                    </div>
                    <FieldError>{errors.fullName?.message}</FieldError>
                  </TextField>
                )}
              />

              <Controller
                name="username"
                control={control}
                render={({ field }) => (
                  <TextField
                    name="text"
                    type="text"
                    isInvalid={errors.username !== undefined}
                  >
                    <div className="floating-field">
                      <Label
                        className={cn(
                          "text-slate-500",
                          errors.username !== undefined && "text-default",
                        )}
                      >
                        Username
                      </Label>
                      <Input
                        {...field}
                        className={"w-full border border-slate-300 py-4"}
                        placeholder=""
                      />
                    </div>
                    <FieldError>{errors.username?.message}</FieldError>
                  </TextField>
                )}
              />

              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    name="email"
                    type="email"
                    isInvalid={errors.email !== undefined}
                  >
                    <div className="floating-field">
                      <Label
                        className={cn(
                          "text-slate-500",
                          errors.email !== undefined && "text-default",
                        )}
                      >
                        Email
                      </Label>
                      <Input
                        {...field}
                        className={"w-full border border-slate-300 py-4"}
                        placeholder=""
                        autoComplete="off"
                      />
                    </div>
                    <FieldError>{errors.email?.message}</FieldError>
                  </TextField>
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField
                    name="password"
                    isInvalid={errors.password !== undefined}
                  >
                    <div className="floating-field">
                      <Label
                        className={cn(
                          "text-slate-500",
                          errors.password !== undefined && "text-default",
                        )}
                      >
                        Password
                      </Label>

                      <Input
                        {...field}
                        type={visiblePassword.password ? "text" : "password"}
                        placeholder=" "
                        className="w-full border border-slate-300 py-4 pr-12"
                      />

                      <button
                        type="button"
                        aria-label={
                          visiblePassword.password
                            ? "Hide password"
                            : "Show password"
                        }
                        aria-pressed={visiblePassword.password}
                        onClick={() => handleVisiblePassword("password")}
                        className="absolute top-1/2 right-3 z-10 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-800"
                      >
                        {visiblePassword.password ? <EyeSlash /> : <Eye />}
                      </button>
                    </div>

                    <FieldError>{errors.password?.message}</FieldError>
                  </TextField>
                )}
              />

              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <TextField
                    name="password"
                    type={visiblePassword.confirmPassword ? "text" : "password"}

                    isInvalid={errors.confirmPassword !== undefined}
                  >
                    <div className="floating-field">
                      <Label
                        className={cn(
                          "text-slate-500",
                          errors.confirmPassword !== undefined &&
                            "text-default",
                        )}
                      >
                        Confirm Password
                      </Label>
                      <Input
                        {...field}
                        placeholder=""
                        className={"w-full border border-slate-300 py-4"}
                      />
                      <button
                        type="button"
                        onClick={() => handleVisiblePassword("confirmPassword")}
                        className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-500 hover:text-slate-800"
                      >
                        {visiblePassword.confirmPassword ? (
                          <EyeSlash />
                        ) : (
                          <Eye />
                        )}
                      </button>
                    </div>

                    <FieldError>{errors.confirmPassword?.message}</FieldError>
                  </TextField>
                )}
              />
            </div>
          </Card.Content>
          <Card.Footer className="mt-8 flex flex-col gap-2">
            <Button className="bg-default w-full rounded-xl py-6" type="submit">
              {isPendingRegister ? <Spinner color="current" /> : "Register"}
            </Button>
          </Card.Footer>
        </Form>
      </Card>
    </div>
  );
};

export default Register;
