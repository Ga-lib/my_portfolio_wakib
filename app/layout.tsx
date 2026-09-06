import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wakib Jahan Galib | Machine Learning Engineer",
  description:
    "Portfolio of Wakib Jahan Galib — Machine Learning Engineer specialising in NLP, deep learning, and full-stack development. 10+ ML projects, 10+ paid client engagements.",
  keywords: ["Machine Learning", "NLP", "Deep Learning", "PyTorch", "Full-Stack", "Bangladesh"],
  authors: [{ name: "Wakib Jahan Galib" }],
  openGraph: {
    title: "Wakib Jahan Galib | ML Engineer",
    description: "ML Engineer · Applied AI · Full-Stack Development",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>        {children}
      </body>
    </html>
  );
}
