import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Providers from "./components/Providers";

export const metadata = {
  title: { default: "Gym Management", template: "%s | Gym Management" },
  description: "Secure, approachable gym management for members and staff.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-950 antialiased">
        <Providers>
          <Navigation />
          <main className="min-h-[calc(100vh-18rem)]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
