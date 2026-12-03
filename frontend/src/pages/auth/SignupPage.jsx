import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AtSign, KeyRound, Mail } from "lucide-react";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import GoogleButton, { OrDivider } from "../../components/auth/GoogleButton";
import RoleSelector from "../../components/auth/RoleSelector";
import PasswordChecklist from "../../components/auth/PasswordChecklist";
import Input from "../../components/ui/Input";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import { useAuth } from "../../hooks/useAuth";
import { getErrorMessage } from "../../lib/api";
import { signupSchema } from "../../validations/auth.schema";

export default function SignupPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: { role: "user", username: "", email: "", password: "", confirmPassword: "", adminCode: "" },
  });

  const role = useWatch({ control, name: "role" });
  const password = useWatch({ control, name: "password" });

  const onSubmit = async ({ confirmPassword, adminCode, ...values }) => {
    setServerError("");
    try {
      const payload = values.role === "admin" ? { ...values, adminCode: adminCode.trim() } : values;
      const user = await registerUser(payload);
      toast.success(`Account created. Welcome, ${user.username}`);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err, "Could not create your account. Please try again."));
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="It takes less than a minute.">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {serverError && <Alert>{serverError}</Alert>}

        <Controller
          name="role"
          control={control}
          render={({ field }) => <RoleSelector value={field.value} onChange={field.onChange} />}
        />

        <Input
          label="Username"
          icon={AtSign}
          autoComplete="username"
          placeholder="your_name"
          error={errors.username?.message}
          {...register("username")}
        />

        <Input
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div>
          <PasswordInput
            autoComplete="new-password"
            placeholder="Create a strong password"
            error={errors.password?.message}
            {...register("password")}
          />
          <PasswordChecklist value={password} />
        </div>

        <PasswordInput
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Type the password again"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        {role === "admin" && (
          <PasswordInput
            label="Admin code"
            autoComplete="off"
            placeholder="Code given by the project owner"
            hint="Admin accounts need a secret code. Ask the person who runs this project."
            error={errors.adminCode?.message}
            {...register("adminCode")}
          />
        )}

        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          {isSubmitting ? "Creating account" : "Create account"}
        </Button>
      </form>

      <OrDivider />
      <GoogleButton label="Sign up with Google" />
      <p className="mt-2 text-center text-xs text-muted">Google sign-up always creates a user account.</p>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-navy-800 underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
