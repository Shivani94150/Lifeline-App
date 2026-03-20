import DriverSignupForm from "@/components/driver/DriverSignupForm";

export const metadata = {
  title: "Driver Signup | Lifeline",
  description: "Register as an ambulance driver on the Lifeline platform.",
};

export default function DriverSignupPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-x-hidden py-12">
      {/* Background Image - reused from login for consistency */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed"
        style={{ backgroundImage: "url('/images/bg-ambulance.jpg')" }}
      />

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80 fixed" />

      {/* Subtle animated gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/30 to-transparent fixed" />

      {/* Content */}
      <div className="relative z-10 w-full px-4 flex items-center justify-center min-h-screen py-8">
        <DriverSignupForm />
      </div>
    </div>
  );
}
