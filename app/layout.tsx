import { Comfortaa, Nunito_Sans } from "next/font/google";
import "./globals.css";

const comfortaa = Comfortaa({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "700"], // add more if needed
});

const nunitoSans = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"], // add more if needed
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunitoSans.variable} ${comfortaa.variable} h-full antialiased`}
    >
      <body className="min-h-screen text-text-primary font-body">
        {children}
      </body>
    </html>
  );
}
