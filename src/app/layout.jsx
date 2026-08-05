import { Inter, JetBrains_Mono } from "next/font/google";
import { WorkspaceProvider } from "@/context/WorkspaceProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Groundswell",
  description:
    "Analyze your YouTube channel, draft Reddit posts that survive a skeptical sub, and write LinkedIn openers people answer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="font-sans">
        <WorkspaceProvider>{children}</WorkspaceProvider>
      </body>
    </html>
  );
}
