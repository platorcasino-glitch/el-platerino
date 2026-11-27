
import "./globals.css";

export const metadata = {
  title: "EL PLATERINO | Ultimate Casino",
  description: "Premium virtual casino experience"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
