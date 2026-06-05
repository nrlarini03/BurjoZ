export const metadata = {
  title: "BurjoZ",
  description: "Burjo modern 24 jam untuk nongkrong anak muda"
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}