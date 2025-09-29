import { League_Spartan } from "next/font/google";
import Image from "next/image";
import "./globals.css";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-league-spartan",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${leagueSpartan.variable} antialiased`}>
        <header className="relative w-full h-40 bg-primary-green">
          <Image
            src="/images/bg-header-mobile.svg"
            alt="Fondo header"
            fill
            className="object-cover object-center md:hidden"
            priority
          />
          <Image
            src="/images/bg-header-desktop.svg"
            alt="Fondo header"
            fill
            className="object-cover object-center hidden md:block"
            priority
          />
        </header>
        {children}
      </body>
    </html>
  );
}
