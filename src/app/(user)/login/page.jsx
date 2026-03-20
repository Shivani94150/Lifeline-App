import LoginCard from "@/components/user/LoginCard";

export const metadata = {
  title: "Login | Lifeline",
  description: "Sign in to Lifeline — your trusted emergency ambulance service platform.",
};

export default function UserLoginPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-ambulance.jpg')" }}
      />

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-800/50 to-slate-900/60" />

      {/* Subtle animated gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 py-8 flex items-center justify-center">
        <LoginCard />
      </div>
    </div>
  );
}
