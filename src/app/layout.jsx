import "./globals.css";
import AppProviders from "@/providers/AppProviders";

export const metadata = {
  title: "Maxgensoft Admin Panel",
  description: "Maxgensoft admin panel built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
