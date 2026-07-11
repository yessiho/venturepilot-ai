import AuthCard from "@/components/auth/auth-card";
import UpdatePasswordForm from "@/components/auth/update-password-form";

export default function UpdatePasswordPage() {
  return (
    <AuthCard
      title="Reset Password"
      description="Enter a new password for your account."
    >
      <UpdatePasswordForm />
    </AuthCard>
  );
}