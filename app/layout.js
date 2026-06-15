import "./globals.css";

export const metadata = {
  title: "RJ's Junk Removal-Moving | Tallahassee Junk Removal",
  description:
    "Tallahassee junk removal, moving help, bulky pickup, and cleanout service for homes, rentals, and local businesses.",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
