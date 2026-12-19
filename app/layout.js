import "./globals.css";

export const metadata = {
  title: "Ganesh Burande | Full-Stack Developer",
  description: "Portfolio of Ganesh Burande, React and full-stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
