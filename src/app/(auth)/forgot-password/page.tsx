import AuthCard from "@/components/auth/auth-card";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot Password"
      description="Enter your email and we'll send you a password reset link."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}