export const metadata = { title: "نسيت كلمة المرور", description: "استعد الوصول إلى حسابك." };

import { AuthCard } from "@/features/authentication/shared/components/auth-card";
import { ForgotPasswordForm } from "@/features/authentication/password-recovery/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="استعادة كلمة المرور"
      description="ادخل رقم الجوال أو الإيميل لإرسال رمز استعادة كلمة المرور"
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
