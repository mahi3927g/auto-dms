import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "InstaDM Automator",
    template: "%s | InstaDM Automator"
  },

  description:
    "Modern Instagram comment-to-DM automation platform for creators, agencies, and businesses.",

  keywords: [
    "Instagram automation",
    "Instagram DM automation",
    "Instagram bot",
    "Comment automation",
    "Instagram marketing",
    "Lead generation",
    "ManyChat alternative"
  ],

  metadataBase: new URL("http://localhost:3000"),

  openGraph: {
    title: "InstaDM Automator",
    description:
      "Turn Instagram comments into automated DM funnels and lead generation workflows.",
    url: "http://localhost:3000",
    siteName: "InstaDM Automator",
    locale: "en_US",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "InstaDM Automator",
    description:
      "Instagram comment-to-DM automation platform for creators and marketers."
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark"
    >
      <body
        className="
          min-h-screen
          bg-[#050816]
          text-white
          antialiased
          selection:bg-fuchsia-500/30
          selection:text-white
        "
      >
        {children}
      </body>
    </html>
  );
}