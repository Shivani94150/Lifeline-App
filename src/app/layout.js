import "@/styles/globals.css";

export const metadata = {
  title: "Lifeline - Ambulance Service Platform",
  description:
    "Lifeline is a reliable ambulance service platform connecting users with emergency medical transport.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
