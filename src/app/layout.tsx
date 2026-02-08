import "./globals.css";
import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";

export const metadata = {
  title: "Kidscloth",
  description: "Cute & colorful kids fashion store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AnimatedBackground />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
