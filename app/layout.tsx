import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Kos Bahagia - Kost Sejahtera",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-cream-custom text-dark-green antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}